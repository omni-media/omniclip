
import {hex} from "@e280/stz"
import {Item, Kind, O, type AnimatableItem, type TimelineFile} from "@omnimedia/omnitool"

import {remove} from "./mutate.js"
import type {Idx} from "./index.js"

export type PresetDirection = "in" | "out"
export type PresetAnimation = Item.Animation & {anchor: NonNullable<Item.Animation["anchor"]>}
export type FadeAnimation = PresetAnimation
export type VisualPresetAnimation = PresetAnimation

function attachedPresets(item: AnimatableItem, items: Item.Any[], direction: PresetDirection) {
	const edge = direction === "in" ? "enter" : "exit"
	return (item.animationIds ?? [])
		.map(id => items.find(entry => entry.id === id))
		.filter((entry): entry is PresetAnimation =>
			entry?.kind === Kind.Animation && entry.anchor?.edge === edge && typeof entry.label === "string")
}

export function findFade(item: Idx.AudioItem, items: Item.Any[], direction: PresetDirection) {
	const label = direction === "in" ? "Fade in" : "Fade out"
	return attachedPresets(item, items, direction).find(entry => entry.anims.gain && entry.label === label)
}

export function findVisualPresets(item: AnimatableItem, items: Item.Any[], direction: PresetDirection) {
	return attachedPresets(item, items, direction).filter(entry => !entry.anims.gain && entry.label)
}

export function findVisualPreset(item: AnimatableItem, items: Item.Any[], direction: PresetDirection) {
	return findVisualPresets(item, items, direction)[0]
}

export function presetDuration(animation: PresetAnimation | undefined) {
	return animation?.anchor.duration ?? 0
}

export function replacePreset(o: O, item: AnimatableItem, previous?: Item.Animation, next?: Item.Animation) {
	const ids = (item.animationIds ?? []).filter(id => id !== previous?.id)
	o.set(item.id, {animationIds: next ? [...ids, next.id] : ids})
	if (previous && !o.timeline.items.some(entry =>
		"animationIds" in entry && entry.animationIds?.includes(previous.id)))
		remove(o.timeline, previous.id)
}

/** Update one item's preset without changing a shared animation. */
export function setPresetDuration(timeline: TimelineFile, item: AnimatableItem, animation: PresetAnimation, duration: number) {
	if (animation.anchor.duration === duration) return

	const shared = timeline.items.some(entry => entry.id !== item.id &&
		"animationIds" in entry && entry.animationIds?.includes(animation.id))
	const next = {
		...animation,
		id: shared ? hex.random(16) : animation.id,
		anims: shared ? structuredClone(animation.anims) : animation.anims,
		anchor: {...animation.anchor, duration},
	}
	if (shared) {
		timeline.items.push(next)
		const updated = {...item, animationIds: item.animationIds?.map(id => id === animation.id ? next.id : id)}
		timeline.items[timeline.items.findIndex(entry => entry.id === item.id)] = updated
	} else {
		timeline.items[timeline.items.findIndex(entry => entry.id === animation.id)] = next
	}
}

