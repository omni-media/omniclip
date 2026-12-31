
import {anim, visualAnimations, type Transform, type TransformAnimation} from "@omnimedia/omnitool"

export const ANIMATION_CHANNELS = visualAnimations.transform.channels
export type AnimatableProperty = typeof ANIMATION_CHANNELS[number]["path"]

function channels<T>(position: {x: T, y: T}, scale: {x: T, y: T}, rotation: T) {
	return {"position.x": position.x, "position.y": position.y, "scale.x": scale.x, "scale.y": scale.y, rotation}
}

const values = ([[x, y], [sx, sy], rotation]: Transform) =>
	channels({x, y}, {x: sx, y: sy}, rotation)

export const getTrack = ({track}: TransformAnimation, path: AnimatableProperty) =>
	channels(track.position, track.scale, track.rotation)[path]

export function changedChannels(before: Transform, after: Transform) {
	const a = values(before), b = values(after)
	return ANIMATION_CHANNELS.map(({path}) => path).filter(path => Math.abs(a[path] - b[path]) > 1e-7)
}

export function editKeyframes(
	source: TransformAnimation | undefined, time: number, transform: Transform,
	paths: readonly AnimatableProperty[], enabled: boolean,
) {
	const draft = source ? structuredClone(source) : anim.transform(visualAnimations.transform.defaultTerp, [])
	const next = values(transform)
	for (const path of paths) {
		const keys = getTrack(draft, path)
		const index = keys.findIndex(([t]) => t === time)
		if (index >= 0) keys.splice(index, 1)
		if (enabled) {
			keys.push([time, next[path]])
			keys.sort(([a], [b]) => a - b)
		}
	}
	return ANIMATION_CHANNELS.some(({path}) => getTrack(draft, path).length) ? draft : undefined
}

