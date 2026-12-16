
import {Id, Kind} from "@omnimedia/omnitool"

import {metrics, styles} from "./styles.js"
import type {TimelineCanvas} from "../canvas.js"
import type {ClipBox} from "../layout/layout.js"
import {Idx} from "../../../../../../../logic/parts/index.js"

export type TimelineClipBox = ClipBox

let gapPattern: CanvasPattern | undefined

function createGapPattern(ctx: CanvasRenderingContext2D) {
	const tile = new OffscreenCanvas(8, 8)
	const stripes = tile.getContext("2d")!
	stripes.strokeStyle = styles.gapStripe
	stripes.lineWidth = 3
	for (const x of [0, 8, 16]) {
		stripes.moveTo(x, 0)
		stripes.lineTo(x - 8, 8)
	}
	stripes.stroke()
	return ctx.createPattern(tile, "repeat")!
}

function roundedRect(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	width: number,
	height: number,
	radius: number
) {
	ctx.beginPath()
	ctx.roundRect(x, y, width, height, radius)
}

function itemColor(kind: Kind) {
	switch (kind) {
		case Kind.Video: return "#34588a"
		case Kind.Clip: return "#34588a"
		case Kind.Audio: return "#175d48"
		case Kind.Image: return "#79532e"
		case Kind.Text: return "#674199"
		case Kind.Caption: return "#51487c"
		case Kind.Transition: return "#7b4d22"
		case Kind.Gap: return styles.gapFill
		default: return "#555b65"
	}
}

function itemDisabled(canvas: TimelineCanvas, itemId: Id) {
	let item = canvas.index.getItemMaybe(itemId)
	while (item) {
		if (item.enabled === false)
			return true
		item = canvas.index.getParent(item.id)
	}
	return false
}

function drawLabel(
	canvas: TimelineCanvas,
	clip: TimelineClipBox,
	labelHeight: number,
	color: string,
	label = clip.label,
	overlay = false,
) {
	const ctx = canvas.ctx

	ctx.font = "12px Inter, sans-serif"
	ctx.fillStyle = overlay ? "rgba(0, 0, 0, 0.55)" : color
	ctx.fillRect(clip.x, clip.y, overlay ? Math.min(clip.width, ctx.measureText(label).width + metrics.labelInsetX * 2) : clip.width, labelHeight)

	ctx.fillStyle = styles.clipLabelText
	ctx.textBaseline = "middle"
	ctx.shadowColor = styles.clipLabelShadow
	ctx.shadowBlur = 2
	ctx.fillText(
		label,
		clip.x + metrics.labelInsetX,
		clip.y + labelHeight / 2 + 0.5
	)
	ctx.shadowBlur = 0
}

function drawContainer(canvas: TimelineCanvas, clip: TimelineClipBox) {
	const color = clip.color ?? styles.containerFill
	if (canvas.isStackCollapsed(clip.itemId)) {
		roundedRect(canvas.ctx, clip.x, clip.y, clip.width, clip.height, metrics.clipRadius)
		canvas.ctx.fillStyle = color
		canvas.ctx.fill()
		drawLabel(canvas, clip, metrics.labelHeight, color, `▸ ${clip.label}`)
		if (itemDisabled(canvas, clip.itemId))
			drawDisabledOverlay(canvas.ctx, clip)
	}
	drawOutline(canvas, clip, clip.color ?? styles.containerStroke)
}

function drawOutline(
	canvas: TimelineCanvas,
	clip: TimelineClipBox,
	stroke: string = styles.trackBorder,
) {
	const ctx = canvas.ctx
	const selected = canvas.selectedItemId() === clip.itemId
	const inset = selected ? Math.min(1, clip.width / 4) : 0
	roundedRect(ctx, clip.x + inset, clip.y + inset,
		clip.width - inset * 2, clip.height - inset * 2, metrics.clipRadius - inset)
	if (selected) {
		ctx.lineWidth = 3
		ctx.strokeStyle = "rgba(0, 0, 0, 0.5)"
		ctx.stroke()
	}
	ctx.lineWidth = selected ? 2 : 1
	ctx.strokeStyle = selected
		? styles.selectedStroke
		: stroke
	ctx.stroke()
}

function drawDisabledOverlay(ctx: CanvasRenderingContext2D, clip: TimelineClipBox) {
	roundedRect(
		ctx,
		clip.x,
		clip.y,
		clip.width,
		clip.height,
		metrics.clipRadius
	)
	ctx.fillStyle = "rgba(12, 12, 12, 0.56)"
	ctx.fill()
}

export function drawClip(canvas: TimelineCanvas, clip: TimelineClipBox) {
	if (Idx.isStructKind(clip.kind))
		return

	if (clip.kind === Kind.Gap) {
		const inset = Math.min(1, clip.width / 4)
		clip = {...clip, x: clip.x + inset, width: clip.width - 2 * inset}
	}

	const ctx = canvas.ctx
	const color = clip.color ?? itemColor(clip.kind)

	const labelHeight = Math.min(metrics.labelHeight, clip.height)
	const contentBox = {
		...clip,
		y: clip.y + labelHeight,
		height: clip.height - labelHeight,
	}

	roundedRect(
		ctx,
		clip.x,
		clip.y,
		clip.width,
		clip.height,
		metrics.clipRadius
	)
	ctx.fillStyle = color
	ctx.fill()

	ctx.save()
	roundedRect(
		ctx,
		clip.x,
		clip.y,
		clip.width,
		clip.height,
		metrics.clipRadius
	)
	ctx.clip()

	const item = canvas.index.getItemMaybe(clip.itemId)
	const missing = item && "mediaHash" in item && !canvas.deps.resolveMedia(item)
	if (missing) {
		ctx.fillStyle = "rgba(0, 0, 0, 0.35)"
		ctx.fillRect(contentBox.x, contentBox.y, contentBox.width, contentBox.height)
		ctx.fillStyle = "#f0a5a5"
		ctx.font = "12px Inter, sans-serif"
		ctx.textBaseline = "middle"
		ctx.fillText(`Missing media: ${item.label ?? "file"}`, contentBox.x + metrics.labelInsetX, contentBox.y + contentBox.height / 2)
	}
	else if (clip.kind === Kind.Video)
		canvas.filmstrips.draw(ctx, {...clip, height: Math.max(0, clip.height - 3)})

	else if (clip.kind === Kind.Audio)
		canvas.waveforms.draw(ctx, contentBox)

	else if (clip.kind === Kind.Clip) {
		const filmstripHeight = contentBox.height * 0.65
		canvas.filmstrips.draw(ctx, {...clip, height: labelHeight + filmstripHeight})
		canvas.waveforms.draw(ctx, {
			...contentBox,
			y: contentBox.y + filmstripHeight,
			height: contentBox.height - filmstripHeight,
		})
	}

	if (clip.kind === Kind.Gap) {
		gapPattern ??= createGapPattern(ctx)
		ctx.fillStyle = gapPattern
		ctx.fillRect(clip.x, clip.y, clip.width, clip.height)
	}
	else
		drawLabel(canvas, clip, labelHeight, color, clip.label, !missing && (clip.kind === Kind.Video || clip.kind === Kind.Clip))
	ctx.restore()

	if (itemDisabled(canvas, clip.itemId))
		drawDisabledOverlay(ctx, clip)

	drawOutline(canvas, clip, clip.kind === Kind.Gap ? styles.gapBorder : styles.trackBorder)
}

function drawDragPreview(
	canvas: TimelineCanvas,
	clips: TimelineClipBox[],
	ghost: TimelineClipBox,
) {
	const source = canvas.getBox(ghost.itemId)
	if (!source)
		return

	canvas.ctx.save()
	canvas.ctx.globalAlpha = 0.7
	canvas.ctx.translate(ghost.x - source.x, ghost.y - source.y)
	for (const clip of clips)
		drawClip(canvas, clip)
	for (const clip of clips)
		if (Idx.isStructKind(clip.kind))
			drawContainer(canvas, clip)
	canvas.ctx.restore()
}

export function drawClips(canvas: TimelineCanvas) {
	const activeFilmstrips = new Set<Id>()
	const activeWaveforms = new Set<Id>()
	const ghost = canvas.deps.session.$ghostClip()
	const previewClips: TimelineClipBox[] = []
	const containers: TimelineClipBox[] = []

	for (const clip of canvas.clips) {
		if (clip.kind === Kind.Video || clip.kind === Kind.Clip)
			activeFilmstrips.add(clip.itemId)
		if (clip.kind === Kind.Audio || clip.kind === Kind.Clip)
			activeWaveforms.add(clip.itemId)
		if (ghost && canvas.index.contains(ghost.itemId, clip.itemId)) {
			previewClips.push(clip)
			continue
		}
		if (Idx.isStructKind(clip.kind))
			containers.push(clip)
		else
			drawClip(canvas, clip)
	}
	for (const clip of containers)
		drawContainer(canvas, clip)

	if (ghost)
		drawDragPreview(canvas, previewClips, ghost)

	canvas.filmstrips.retain(activeFilmstrips)
	canvas.waveforms.retain(activeWaveforms)
}

