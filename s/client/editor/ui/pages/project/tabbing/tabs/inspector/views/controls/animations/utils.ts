
import {AnimationPreset, animationPresets, Item} from "@omnimedia/omnitool"

import type {Idx} from "../../../../../../../../logic/parts/index.js"
import type {PresetDirection} from "../../../../../../../../logic/parts/anims.js"

export type PresetItem = Item.Text | Item.Caption | Idx.VideoItem | Item.Image

const ORDER = ["fade", "slide", "zoom", "spin", "bounce"]

const presetOrder = (name: string) => {
	const i = ORDER.findIndex(prefix => name.toLowerCase().startsWith(prefix))
	return i === -1 ? ORDER.length : i
}

export const getPresetEntries = (direction: PresetDirection) => {
	const suffix = direction === "in" ? "In" : "Out"
	return (Object.entries(animationPresets) as [AnimationPreset, typeof animationPresets[AnimationPreset]][])
		.filter(([name]) => name.endsWith(suffix))
		.sort(([a], [b]) => presetOrder(a) - presetOrder(b))
}

export const seconds = (ms: number) =>
	Number((ms / 1000).toFixed(2))
