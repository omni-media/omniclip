
import {signal} from "@e280/strata"
import {Kimura, type TransformDelta} from "@omnimedia/kimura"
import {Container, FederatedPointerEvent, Sprite, Text, Ticker} from "pixi.js"
import {combineTransforms, type Id, type Item, type Driver, type Transform, type VisualAnimatableItem} from "@omnimedia/omnitool"

import {OmniSession} from "../session.js"

function transformAfterDrag(object: Container, transform: Transform, delta: TransformDelta, origin: [number, number]): Transform {
	const bounds = object instanceof Sprite ? object.texture.orig
		: object instanceof Text ? object.bounds : object.getLocalBounds()
	const end = object.toGlobal({x: bounds.width * origin[0], y: bounds.height * origin[1]})
	const start = delta.matrix.applyInverse(end)
	return combineTransforms(transform, [
		[end.x - start.x, end.y - start.y], delta.scale, delta.rotation * 180 / Math.PI,
	])
}

export class Stage {
	kimura

	compositor: Driver["compositor"]
	#drag?: {object: Container, crop: number[], delta?: TransformDelta}
	#viewerZoom = 1
	#ticker = new Ticker()
	#active: {id: Id, object: Container} | null = null
	#resizeObserver = new ResizeObserver(() => this.#render())
	$preserveAspectRatio = signal(true)

	constructor(private session: OmniSession) {
		this.compositor = session.deps.driver.compositor
		this.compositor.pixi.stage.sortableChildren = true
		this.kimura = new Kimura({
			stage: this.compositor.pixi.stage,
			onTransform: delta => { if (this.#drag) this.#drag.delta = delta },
		})
		this.compositor.pixi.stage.onRender = () => {
			if (!this.#active || this.kimura.isDragging) return
			const crop = this.kimura.crop
			this.kimura.group = [this.#active.object]
			this.kimura.crop = crop
		}
		this.$preserveAspectRatio.on(value => {this.kimura.preserveAspectRatio = value})

		this.kimura.stageWidth = this.compositor.pixi.renderer.width
		this.kimura.stageHeight = this.compositor.pixi.renderer.height

		this.#ticker.add(() => this.#render())
		this.#resizeObserver.observe(this.compositor.pixi.renderer.canvas)
		this.#wireSelection()
		this.#wirePointerEvents()
	}

	get activeObject() {
		const selected = this.session.$selectedItem()
		if (selected)
			return this.compositor.getActiveObject(selected)
	}

	resize(width: number, height: number) {
		this.session.deps.player.resize(width, height)
		this.kimura.stageWidth = width
		this.kimura.stageHeight = height
	}

	setViewerZoom(zoom: number) {
		this.#viewerZoom = zoom
		this.#render()
	}

	#render() {
		this.#scaleOverlayToViewport()
		this.compositor.pixi.renderer.render(this.compositor.pixi.stage)
	}

	#scaleOverlayToViewport() {
		const renderer = this.compositor.pixi.renderer
		const {clientWidth: width, clientHeight: height} = renderer.canvas
		if (width && height)
			this.kimura.setOverlayScale(
				Math.max(renderer.width / width, renderer.height / height) / this.#viewerZoom,
			)
	}

	/**
	 * Recalculates kimura bounds and redraws its wireframe
	 **/
	refresh() {
		const id = this.session.$selectedItem()
		const object = id && this.compositor.getActiveObject(id)

		if (object)
			this.#activate({id, object})
		else
			this.#deactivate()

		this.#render()
	}

	#wireSelection() {
		this.session.$selectedItem.on(id => {
			if (!id) {
				this.#deactivate()
				return
			}

			const object = this.compositor.getActiveObject(id)
			if (object)
				this.#activate({id, object})
		})
	}

	#wirePointerEvents() {
		this.compositor.onPointerDown.on(({event, id, object}) => {
			this.session.$selectedItem(id)
			this.#activate({id, object, event})
		})

		this.compositor.onDispose.on(({object}) => {
			if (this.kimura.group[0] === object)
				this.#deactivate()
		})

		this.compositor.pixi.stage.on("pointerdown", () => {
			if (this.kimura.isDragging && this.session.playback.$isPlaying())
				this.session.playback.pause()
			const object = this.#active?.object
			if (!object || !this.kimura.isDragging) return
			this.#drag = {object, crop: this.kimura.crop}
			this.#ticker.start()
		})

		for (const evt of ['pointerup', 'pointerupoutside'] as const)
			this.compositor.pixi.stage.on(evt, () => this.#commitActiveTransform())
	}

	#activate({id, object, event}: {id: Id, object: Container, event?: FederatedPointerEvent}) {
		this.#active = {id, object}

		const item = this.session.index.getItem<VisualAnimatableItem>(id)
		const spatial = this.session.index.getItemMaybe<Item.Spatial>(item.spatialId)

		const stage = this.compositor.pixi.stage
		this.kimura.removeFromParent()
		stage.addChildAt(this.kimura, stage.getChildIndex(object) + 1)
		this.kimura.group = [object]
		this.kimura.crop = spatial?.crop ?? [0, 0, 0, 0]

		if (event)
			this.kimura.emit('pointerdown', event)
	}

	#deactivate() {
		this.kimura.group = []
		this.compositor.pixi.stage.removeChild(this.kimura)
		this.#active = null
	}

	#commitActiveTransform() {
		const drag = this.#drag
		this.#drag = undefined
		this.#ticker.stop()
		if (!drag || drag.object !== this.#active?.object) return

		const {id, object} = this.#active
		const crop = this.kimura.crop
		const {delta} = drag
		const cropped = crop.some((v, i) => v !== drag.crop[i])
		if (!delta && !cropped) return

		const {index} = this.session
		const item = index.getItem<VisualAnimatableItem>(id)
		const laneStart = index.getItemLaneStart(id, this.session.$viewedItemId())
		const time = Math.max(0, Math.min(item.duration, this.session.$playhead() - laneStart))
		const edit = this.session.transformAt(item, time)
		const next = delta && transformAfterDrag(object, edit.transform, delta, edit.spatial?.origin ?? [0.5, 0.5])
		edit.save(next, cropped ? crop : undefined)
		this.#render()
	}
}

