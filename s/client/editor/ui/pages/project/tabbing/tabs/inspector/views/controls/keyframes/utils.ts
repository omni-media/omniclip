import type {Item, Keyframes, TransformAnimation} from "@omnimedia/omnitool"
import {ANIMATION_CHANNELS, getTrack} from "../../../../../../../../logic/parts/keyframes.js"

export {ANIMATION_CHANNELS, getTrack, type AnimatableProperty} from "../../../../../../../../logic/parts/keyframes.js"
export {clamp} from '../../../../../utils/math.js'
export type SpatialLike = Item.Spatial

const titleCase = (text: string) =>
	text.replaceAll('.', ' ').replace(/\b\w/g, letter => letter.toUpperCase())

export const getAnimationRows = (animation: TransformAnimation | undefined, time: number) =>
	ANIMATION_CHANNELS.map(channel => {
		const keyframes = animation ? getTrack(animation, channel.path) : []
		return {
			channel,
			keyframes,
			label: titleCase(channel.path),
			active: keyframes.some(([keyframeTime]) => keyframeTime === time),
		}
	})

export const getKeyframeNav = (rows: readonly {keyframes: Keyframes}[], time: number) => {
	const times = [...new Set(rows.flatMap(({keyframes}) => keyframes.map(([keyframeTime]) => keyframeTime)))]
		.sort((a, b) => a - b)
	return {
		previousTime: times.findLast(keyframeTime => keyframeTime < time),
		nextTime: times.find(keyframeTime => keyframeTime > time),
		animatedCount: rows.filter(({keyframes}) => keyframes.length).length,
	}
}
