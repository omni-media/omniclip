
import {hex, microbounce} from "@e280/stz"
import type {Transcription} from "@omnimedia/omnitool"
import {afterEffect, derived, signal} from "@e280/strata"
import {ms, Ms, type VisualAnimatableItem, computeItemDuration, ContainerItem, Driver, Id, Item, Kind, O, Resource, TimelineFile, TransitionName, VideoPlayer} from "@omnimedia/omnitool"

import {Stage} from "./parts/stage.js"
import {Tool} from "./parts/modes/tool.js"
import {Idx, Index} from "./parts/index.js"
import {Viewport} from "./parts/viewport.js"
import {Playback} from "./parts/playback.js"
import {selectTool} from "./parts/modes/select.js"
import {Strata} from "../../context/parts/strata.js"
import {Organization} from "./parts/organization.js"
import {add, remove, update} from "./parts/mutate.js"
import {Proposal} from "./parts/proposal/proposal.js"
import {applyTimelinePatch} from "./timeline/patch.js"
import {copyTags} from "../../context/parts/tags/ops.js"
import {ruleConflictMessage} from "./utils/rule-conflict.js"
import type {TimelinePatch} from "@omnimedia/omniso/timeline"
import {trim} from "./parts/interactions/trim/parts/action.js"
import type {ToastManager} from "../../context/parts/toast/toast.js"
import type {DropIntent} from "./parts/interactions/drag/parts/intent.js"
import {resizeTransition} from "./parts/interactions/trim/parts/transition.js"
import {TimelineCanvas} from "../pages/project/tabbing/tabs/edit/canvas/canvas.js"
import {PIXELS_PER_MILLISECOND} from "../pages/project/tabbing/tabs/edit/constants.js"
import {TimelineClipBox} from "../pages/project/tabbing/tabs/edit/canvas/draw/clip.js"
import {copyClip, removeTree, replaceChild, splitClip, wrapChild} from "./parts/operations/operations.js"
import {changedChannels, editKeyframes, type AnimatableProperty} from "./parts/keyframes.js"
import {hasTransformKeyframes, resolveTransformAnimation, transform as identity, type Transform, type TransformAnimation} from "@omnimedia/omnitool"

type Animated = Item.Animation & {anims: {transform: TransformAnimation}}

export class OmniSession {
	#index

	$playhead = signal<Ms>(ms(0))
	$ghostPlayhead = signal<Ms | null>(null)

	$selectedItem = signal<Id | null>(null)
	$viewedItemId = signal<Id>("")
	$proposal = signal<Proposal | null>(null)
	$ghostClip = signal<TimelineClipBox | null>(null)
	$trimPreviewOffsetPx = signal(0)
	$drop = signal<DropIntent | null>(null)

	viewport = new Viewport(PIXELS_PER_MILLISECOND)
	organization = new Organization(this)

	canvas
	stage
	playback
	activeMode = signal(selectTool(this))

	constructor(public deps: {
		strata: Strata,
		player: VideoPlayer,
		driver: Driver,
		toasts: ToastManager,
		resolveMedia: (item: Item.Any) => Resource.Media | null,
		resolvePreview: (hash: string) => string | null,
	}) {
		this.canvas = new TimelineCanvas({
			session: this,
			timeline: this.deps.strata.timeline,
			player: this.deps.player,
			driver: this.deps.driver,
			settings: this.deps.strata.settings,
			resolveMedia: this.deps.resolveMedia,
			resolvePreview: this.deps.resolvePreview,
		})
		this.stage = new Stage(this)
		this.playback = new Playback(this.deps.player)
		this.#index = derived(() => new Index(deps.strata.timeline.state as TimelineFile))
		this.$viewedItemId(deps.strata.timeline.state.rootId)

		this.viewport.$width.on(this.#updateMinZoom)
		this.deps.strata.timeline.lens(s => s).on(microbounce(() => {
			if (!this.#index().getItemMaybe(this.$viewedItemId()))
				this.$viewedItemId(this.timeline.state.rootId)
			this.#updateMinZoom()
			if (this.$playhead() > this.viewedDuration())
				this.$playhead(ms(this.viewedDuration()))
		}))

		const $activePlayhead = derived(() =>
			this.playback.$isPlaying()
				? this.$playhead()
				: this.$ghostPlayhead() ?? this.$playhead()
		)
		afterEffect($activePlayhead, time => {
			if (!this.playback.$isPlaying() && !this.stage.kimura.isDragging)
				this.playback.seek(time)
		})
	}

	/**
	 * After undo/redo reconcile session state
	 * */
	reconcile() {
		const index = this.#index()

		if (!index.getItemMaybe(this.$viewedItemId()))
			this.$viewedItemId(this.timeline.state.rootId)

		if (!index.getItemMaybe(this.$selectedItem()))
			this.$selectedItem(null)

		this.clearProposal()
		this.canvas.clearPreviews()
		this.canvas.scheduleDraw()
	}

	get timeline() {
		return this.deps.strata.timeline
	}

	get toasts() { return this.deps.toasts }

	getId() { return hex.random(16) }

	/** Apply one synchronous, undoable edit using Omnitool's sugar. */
	edit<T>(change: (omni: O) => T): T {
		return this.timeline.mutate(state => {
			const omni = new O({timeline: state as TimelineFile})
			const result = change(omni)
			Object.assign(state, omni.timeline)
			return result
		})
	}

	async commitPatch(patch: TimelinePatch) {
		const previous = this.timeline.state as TimelineFile
		const timeline = applyTimelinePatch(previous, patch)
		const conflict = ruleConflictMessage(this.organization.rules(new Index(timeline)))
		if (conflict)
			throw new Error(conflict)
		await this.timeline.mutate(state => Object.assign(state, timeline, {audio: timeline.audio}))
		this.reconcile()
	}

	timelineFrom(rootId: Id = this.timeline.state.rootId): TimelineFile {
		return {...this.timeline.state, rootId}
	}

	get index() {
		return this.$proposal()?.index ?? this.#index()
	}

	async redo() {
		await this.deps.strata.edit.redo()
		this.reconcile()
	}

	async undo() {
		//TODO: undo does not undo rotation correctly
		await this.deps.strata.edit.undo()
		this.reconcile()
	}

	setProposal(proposal: Proposal | null) {
		this.$proposal(proposal)
	}

	clearProposal() {
		this.$proposal(null)
	}

	/** Append to the currently viewed timeline container. */
	appendItem<T extends Item.Any>(create: (omni: O) => T): T | null {
		const parent = this.index.getItem<ContainerItem>(this.$viewedItemId())
		const state = this.timeline.state as TimelineFile
		const draft = {...state, items: [...state.items]}
		const omni = new O({timeline: draft})
		const item = create(omni)
		if (!this.organization.rules(new Index(omni.timeline)).allowsItem(parent.id, item.id))
			return null

		omni.set<typeof parent>(parent.id, {
			childrenIds: [...parent.childrenIds, item.id],
		})
		this.timeline.mutate(state => Object.assign(state, omni.timeline))

		this.$selectedItem(item.id)
		this.playback.seek(this.$playhead())
		return item
	}

	createCaption(item: Idx.VideoItem | Idx.AudioItem, transcript: Transcription, options: Parameters<O["captions"]["make"]>[1]) {
		const parent = this.index.getParent(item.id)
		if (parent && !this.organization.rules().allowsUntaggedKind(parent.id, Kind.Caption))
			return null

		return this.edit(omni => {
			const caption = omni.captions.make(transcript, {
				...options, itemId: item.id, start: item.start, duration: item.duration,
			})
			if (parent?.kind === Kind.Stack)
				omni.set<typeof parent>(parent.id, {childrenIds: [caption.id, ...parent.childrenIds]})
			else {
				const stack = omni.stack(caption, item)
				if (parent)
					omni.set<typeof parent>(parent.id, {childrenIds: replaceChild(parent.childrenIds, item.id, [stack.id])})
				else omni.state.timeline = {...omni.timeline, rootId: stack.id}
			}
			return caption
		})
	}

	/** Wraps item with new container. */
	wrapItem(itemId: Id, type: "stack" | "sequence") {
		const parent = this.index.getParent(itemId)
		if (!parent)
			return

		const container: Idx.Struct = {
			id: this.getId(),
			kind: type === "stack" ? Kind.Stack : Kind.Sequence,
			childrenIds: [itemId],
		}

		this.timeline.mutate(state => {
			add(state, container)
			update(state, parent.id, wrapChild(parent, itemId, container))
		})

		this.$selectedItem(container.id)
	}

	duplicateClip(itemId: Id) {
		const item = this.index.getItemMaybe(itemId)
		const parent = this.index.getParent(itemId)
		if (!item || !parent || !Idx.isClip(item.kind))
			return

		const {copy, items} = copyClip(
			item as Idx.Clip,
			this.index,
			() => this.getId(),
		)

		this.deps.strata.edit.mutate(({timeline: state, outliner}) => {
			copyTags(outliner, itemId, [copy.id])
			for (const item of items)
				add(state, item)
			update(state, parent.id, {
				childrenIds: replaceChild(parent.childrenIds, itemId, [itemId, copy.id]),
			})
		})

		this.$selectedItem(copy.id)
		this.canvas.scheduleDraw()
	}

	applyTransitionToSelection(name: TransitionName, duration: number) {
		const selected = this.index.getItemMaybe(this.$selectedItem())
		if (!selected)
			return false

		const parent = this.index.getParent(selected.id)
		if (parent?.kind !== Kind.Sequence)
			return false
		if (Idx.isTransition(selected))
			return this.#updateTransition(selected.id, name, duration)

		const childIndex = parent.childrenIds.indexOf(selected.id)
		if (!this.isVisualItem(selected) || childIndex === -1)
			return false

		const [prev, next] = [-1, 1].map(d => this.index.getItemMaybe(parent.childrenIds[childIndex + d]))
		const transition = [prev, next].find((s): s is Item.Transition => !!s && Idx.isTransition(s))
		if (transition)
			return this.#updateTransition(transition.id, name, duration)

		const index = this.isVisualItem(next) ? childIndex + 1 : this.isVisualItem(prev) ? childIndex : -1
		if (index === -1)
			return false
		return this.#createTransition(parent, index, name, duration)
	}

	applyTransitionAt(name: TransitionName, duration: number, targetId: Id) {
		const target = this.index.getItemMaybe(targetId)
		if (!target)
			return false
		if (Idx.isTransition(target))
			return this.#updateTransition(target.id, name, duration)

		const parent = this.index.getParent(target.id)
		const index = parent?.childrenIds.indexOf(target.id) ?? -1
		const previous = parent && this.index.getItemMaybe(parent.childrenIds[index - 1])
		if (parent?.kind !== Kind.Sequence || !this.isVisualItem(previous) || !this.isVisualItem(target))
			return false
		return this.#createTransition(parent, index, name, duration)
	}

	#createTransition(parent: Item.Sequence, index: number, name: TransitionName, duration: number) {
		const created = this.edit(omni => {
			const created = omni.transition[name](duration)
			const s = omni.timeline
			const childrenIds = [...parent.childrenIds]
			childrenIds.splice(index, 0, created.id)
			this.#applyTransitionResize(s, {...created, duration: 0}, duration, childrenIds, index)
			update(s, parent.id, {childrenIds})
			return created
		})

		this.$selectedItem(created.id)
		this.canvas.scheduleDraw()
		return true
	}

	#applyTransitionResize(state: TimelineFile, transition: Item.Transition, duration: number, childrenIds: readonly Id[], index: number) {
		const prev = this.index.getItemMaybe<Idx.Clip>(childrenIds[index - 1])
		const next = this.index.getItemMaybe<Idx.Clip>(childrenIds[index + 1])
		const overlay = resizeTransition(transition, duration, prev, next, this.deps.resolveMedia)

		for (const [id, item] of overlay)
			update(state, id, item)
	}

	#updateTransition(id: Id, name: TransitionName, duration: number) {
		this.timeline.mutate(s => update(s, id, {name, duration}))
		this.$selectedItem(id)
		this.canvas.scheduleDraw()
		return true
	}

	isVisualItem(item: Item.Any | undefined): item is Idx.VideoItem | Item.Image | Item.Text | Item.Caption {
		return [Kind.Video, Kind.Clip, Kind.Image, Kind.Text, Kind.Caption].includes(item?.kind as Kind)
	}

	setGhostClip(ghostClip: TimelineClipBox | null) {
		this.$ghostClip(ghostClip)
	}

	setTrimPreviewOffsetPx(offset: number) {
		this.$trimPreviewOffsetPx(offset)
	}

	setMode(mode: Tool) {
		const isSame = mode(this).id === this.activeMode().id
		if(isSame) {
			this.activeMode(selectTool(this))
		}
		else {
			this.activeMode(mode(this))
		}
		this.canvas.clearPreviews()
		this.canvas.switchCursor(this.activeMode().id)
		this.canvas.scheduleDraw()
	}

	seekPlayhead(time: Ms) {
		this.playback.pause()
		this.$playhead(ms(Math.min(Math.max(0, time), this.viewedDuration())))
		this.$ghostPlayhead(null)
	}

	setGhostPlayhead(time: Ms | null) {
		if (!this.stage.kimura.isDragging)
			this.$ghostPlayhead(time)
	}

	clearGhostPlayhead() {
		this.setGhostPlayhead(null)
	}

	viewedDuration() {
		return computeItemDuration(this.$viewedItemId(), this.deps.strata.timeline.state)
	}

	#computeMinZoom() {
		const duration = this.viewedDuration()
		const width = this.viewport.width
		const timelineFill = 0.5
		const zoom = duration && width
			? width * timelineFill / (duration * this.viewport.pixelsPerMillisecond)
			: 0.2

		return Math.min(1, zoom)
	}

	#updateMinZoom = () => {
		this.viewport.setMinZoom(this.#computeMinZoom())
	}

	transformAt(item: VisualAnimatableItem, time: number) {
		const spatial = this.index.getItemMaybe<Item.Spatial>(item.spatialId)
		const ids = item.animationIds ?? []
		const animations = ids.map(id => this.index.getItemMaybe<Item.Animation>(id))
			.filter((animation): animation is Animated =>
				!!animation?.anims.transform && animation.enabled !== false &&
				!animation.anims.transform.additive && hasTransformKeyframes(animation.anims.transform))

		const animation = animations.at(-1)
		const base = spatial && spatial.enabled !== false ? spatial.transform : identity()
		const transform = animations.reduce(
			(value, entry) => resolveTransformAnimation(time, entry.anims.transform, value), base)

		const writeKeys = (state: TimelineFile, paths: readonly AnimatableProperty[], values: Transform, enabled = true) => {
			if (!paths.length) return

			const track = editKeyframes(animation?.anims.transform, time, values, paths, enabled)
			const {transform: _previous, ...otherAnims} = animation?.anims ?? {}
			const anims = track ? {...otherAnims, transform: track} : otherAnims

			const shared = animation && state.items.some(other => other.id !== item.id &&
				"animationIds" in other && other.animationIds?.includes(animation.id))

			if (!track && animation && !Object.keys(anims).length) {
				if (!shared) remove(state, animation.id)
				update(state, item.id, {animationIds: ids.filter(id => id !== animation.id)})
				return
			}

			if (animation && !shared) {
				update(state, animation.id, {anims})
				return
			}

			const id = this.getId()
			add(state, {...animation, id, kind: Kind.Animation, anims})
			update(state, item.id, {
				animationIds: animation ? ids.map(key => key === animation.id ? id : key) : [...ids, id],
			})
		}

		const setKeyframes = (paths: readonly AnimatableProperty[], enabled = true) =>
			this.timeline.mutate(state => writeKeys(state, paths, transform, enabled))

		const save = (next?: Transform, crop?: Item.Spatial["crop"]) => this.timeline.mutate(state => {
			if (next && animation)
				writeKeys(state, changedChannels(transform, next), next)

			const transformPatch = next && !animation ? {transform: next, enabled: true} : undefined
			if (!crop && !transformPatch) return

			const patch: Partial<Item.Spatial> = {...transformPatch, ...(crop && {crop})}
			const shared = spatial && state.items.some(other => other.id !== item.id &&
				"spatialId" in other && other.spatialId === spatial.id)
			if (spatial && !shared) {
				update(state, spatial.id, patch)
				return
			}

			const id = this.getId()
			add(state, {kind: Kind.Spatial, transform: identity(), ...spatial, ...patch, id})
			update(state, item.id, {spatialId: id})
		})

		return {transform, animation, spatial, save, setKeyframes}
	}

	stepPlayheadFrame(direction: -1 | 1) {
		const frameDuration = 1000 / this.deps.strata.settings.state.timebase
		const currentFrame = this.$playhead() / frameDuration

		const nextFrame = direction > 0
			? Math.floor(currentFrame) + 1
			: Math.ceil(currentFrame) - 1
		const time = ms(Math.max(0, Math.min(this.deps.player.duration, nextFrame * frameDuration)))

		this.seekPlayhead(time)
	}

	getPlayheadInMs() {
		return this.$playhead()
	}

	playheadViewportX() {
		return this.viewport.timeToViewportX(this.$playhead())
	}

	zoomAnchor() {
		const x = this.playheadViewportX()
		return x >= 0 && x <= this.viewport.width
			? x
			: this.viewport.width / 2
	}

	splitAtPlayhead() {
		return this.splitSelectedItemAtTime(this.getPlayheadInMs())
	}

	splitSelectedItemAtTime(time: Ms) {
		const clipId = this.$selectedItem()
		if (clipId === null)
			return

		this.splitClipAt(clipId, time)
	}

	splitClipAt(clipId: Id, time: Ms) {
		this.deps.strata.edit.mutate(({timeline: state, outliner}) => {
			const clip = this.index.getItem<Idx.Clip>(clipId)
			const parent = this.index.getParent(clipId)

			if (!parent)
				return

			const offset = ms(time - this.index.getItemLaneStart(clipId, this.$viewedItemId()))
			if (offset <= 0 || offset >= clip.duration)
				return

			const id = () => this.getId()
			const leftId = id()
			const rightId = id()
			const {left, right} = splitClip(clip, leftId, rightId, offset)
			const {items} = copyClip(
				right,
				this.index,
				id,
				right.id,
			)
			copyTags(outliner, clipId, [leftId, rightId])
			add(state, left)
			for (const item of items)
				add(state, item)
			remove(state, clipId)

			if (parent.kind === Kind.Sequence) {
				update(state, parent.id, {
					childrenIds: replaceChild(parent.childrenIds, clipId, [leftId, rightId])
				})
				return
			}

			const seqId = id()
			const sequence: Item.Sequence = {
				id: seqId,
				kind: Kind.Sequence,
				childrenIds: [leftId, rightId],
			}
			add(state, sequence)
			update(state, parent.id, wrapChild(parent, clipId, sequence))
		})

		this.canvas.clearPreviews()
		this.$selectedItem(null)
	}

	trimClip(clipId: Id, time: Ms, edge: 'start' | 'end') {
		this.timeline.mutate(state => {
			const clip = this.index.getItem<Idx.Clip>(clipId)
			const laneStart = this.index.getItemLaneStart(clipId, this.$viewedItemId())
			const mediaDuration = this.deps.resolveMedia(clip)?.duration
			update(state, clipId, trim(clip, edge, time - laneStart, mediaDuration))
		})
	}

	deleteClip(clipId: Id | null) {
		if (clipId === null)
			return

		this.timeline.mutate(state => {
			const parent = this.index.getParent(clipId)
			if (!parent)
				return

			const item = this.index.getItem<Item.Any>(clipId)
			if (Idx.isTransition(item))
				this.#applyTransitionResize(state, item, 0, parent.childrenIds, parent.childrenIds.indexOf(clipId))

			removeTree(state, clipId)
			update(state, parent.id, {
				childrenIds: parent.childrenIds.filter(childId => childId !== clipId)
			})
		})

		this.reconcile()
	}
}
