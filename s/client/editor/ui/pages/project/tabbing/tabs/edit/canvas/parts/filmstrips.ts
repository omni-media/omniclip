
import {Filmstrip, Id, ms} from "@omnimedia/omnitool"

import {metrics} from "../draw/styles.js"
import type {TimelineCanvas} from "../canvas.js"
import type {TimelineClipBox} from "../draw/clip.js"
import type {Idx} from "../../../../../../../logic/parts/index.js"

type Tile = {
	time: number
	canvas: HTMLCanvasElement | OffscreenCanvas
}

type Entry = {
	filmstrip: Filmstrip | null
	tiles: Tile[]
	preview?: HTMLImageElement | undefined
	previewUrl?: string | undefined
}

const THUMB_WIDTH_PX = 100

export class TimelineFilmstrips {
	#entries = new Map<Id, Entry>()

	constructor(private canvas: TimelineCanvas) {}

	retain(itemIds: Set<Id>) {
		for (const id of this.#entries.keys()) {
			if (!itemIds.has(id))
				this.#entries.delete(id)
		}
	}

	draw(ctx: CanvasRenderingContext2D, box: TimelineClipBox) {
		const clip = this.canvas.deps.session.index.getItem<Idx.VideoItem>(box.itemId)
		const range = this.#visibleRange(box, clip)
		if (!range)
			return

		const media = this.canvas.deps.resolveMedia(clip)

		if (!media)
			return

		const entry = this.#entry(clip)
		this.#sync(entry, range, clip)

		if (!entry.tiles.length) {
			const url = this.canvas.deps.resolvePreview(clip.mediaHash)
			if (url && entry.previewUrl !== url) {
				entry.previewUrl = url
				const image = new Image()
				image.onload = () => { entry.preview = image; this.canvas.scheduleDraw() }
				image.src = url
			}
		}

		ctx.save()
		ctx.beginPath()
		ctx.rect(box.x, box.y, box.width, box.height)
		ctx.clip()


		if (!entry.tiles.length && entry.preview) {
			const image = entry.preview
			const scale = Math.max(THUMB_WIDTH_PX / image.width, box.height / image.height)
			const width = THUMB_WIDTH_PX / scale, height = box.height / scale
			const left = this.#tileLeft(box, clip, range[0])
			const right = this.#tileLeft(box, clip, range[1])
			for (let x = left; x < right; x += THUMB_WIDTH_PX)
				ctx.drawImage(image, (image.width - width) / 2, (image.height - height) / 2, width, height,
					box.x + x, box.y, THUMB_WIDTH_PX, box.height)
		}

		for (const tile of entry.tiles) {
			const x = box.x + this.#tileLeft(box, clip, tile.time)
			const width = this.#tileWidth(box, clip)
			if (x >= box.x + box.width || x + width <= box.x)
				continue

			ctx.drawImage(tile.canvas as CanvasImageSource, x, box.y, width, box.height)
		}

		ctx.fillStyle = "rgba(0, 0, 0, 0.08)"
		ctx.fillRect(box.x, box.y, box.width, box.height)
		ctx.restore()
	}

	#entry(clip: Idx.VideoItem) {
		const existing = this.#entries.get(clip.id)
		if (existing)
			return existing

		const media = this.canvas.deps.resolveMedia(clip)!

		const entry: Entry = {
			tiles: [],
			filmstrip: null
		}

		Filmstrip.init(media.url, {
			frequency: this.#frequencyInSeconds(),
			onPlaceholders: times => {
				if (!entry.tiles.length) return

				entry.tiles = times.map(time => ({
					time,
					canvas: this.#closest(entry.tiles, time).canvas,
				}))
				this.canvas.scheduleDraw()
			},
			onChange: tiles => {
				entry.preview = undefined
				entry.tiles = tiles.map(({canvas, time}) => ({canvas: canvas.canvas, time}))
				this.canvas.scheduleDraw()
			},
			canvasSinkOptions: {
				width: THUMB_WIDTH_PX,
				height: metrics.trackHeight,
				fit: "cover",
			}
		}).then(filmstrip => {
			entry.filmstrip = filmstrip
			this.canvas.scheduleDraw()
		})

		this.#entries.set(clip.id, entry)
		return entry
	}

	#sync(entry: Entry, range: [number, number], clip: Idx.VideoItem) {
		const frequency = this.#frequencyInSeconds() * clip.speed.rate
		entry.filmstrip?.update({range, frequency})
	}

	#visibleRange(box: TimelineClipBox, clip: Idx.VideoItem) {
		const viewportLeft = this.canvas.viewport.scrollLeft
		const viewportRight = viewportLeft + this.canvas.viewport.width
		const previewOffset = this.canvas.trimPreviewOffsetPx()
		const renderedLeft = box.x + previewOffset
		const renderedRight = renderedLeft + box.width
		const visibleLeft = Math.max(renderedLeft, viewportLeft)
		const visibleRight = Math.min(renderedRight, viewportRight)

		if (visibleLeft >= visibleRight)
			return null

		const start = clip.start + this.canvas.viewport.xToTime(visibleLeft - renderedLeft) * clip.speed.rate
		const end = clip.start + this.canvas.viewport.xToTime(visibleRight - renderedLeft) * clip.speed.rate
		return [start / 1000, end / 1000] as [number, number]
	}

	#frequencyInSeconds() {
		const pixelsPerMillisecond = this.canvas.viewport.durationToWidth(ms(1))
		return THUMB_WIDTH_PX / (pixelsPerMillisecond * 1000)
	}

	#tileLeft(box: TimelineClipBox, clip: Idx.VideoItem, time: number) {
		if (clip.duration <= 0)
			return 0

		return ((time * 1000 - clip.start) / (clip.duration * clip.speed.rate)) * box.width
	}

	#tileWidth(box: TimelineClipBox, clip: Idx.VideoItem) {
		if (clip.duration <= 0)
			return 0

		return (this.#frequencyInSeconds() * 1000 / clip.duration) * box.width
	}

	#closest(tiles: Tile[], time: number) {
		return tiles.reduce((a, b) =>
			Math.abs(b.time - time) < Math.abs(a.time - time) ? b : a,
		)
	}
}

