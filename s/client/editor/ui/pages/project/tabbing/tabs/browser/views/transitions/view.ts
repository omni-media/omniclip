
import {html} from "lit"
import {light, useMount, useOnce} from "@e280/sly"
import type {Transition} from "@omnimedia/omnitool"

import {createTransitionPreviews} from "./previews.js"

export const TransitionPreview = light((previews: ReturnType<typeof createTransitionPreviews>, transition: Transition) => {
	const canvas = useOnce(() => document.createElement("canvas"))
	useMount(() => {
		canvas.className = "transition-preview"
		canvas.dataset.name = transition.name
		canvas.width = 160
		canvas.height = 90
		return previews.observe(canvas)
	})
	return html`${canvas}`
})

