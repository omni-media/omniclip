
import {html} from "lit"
import {createElement} from "react"
import type {Signal} from "@e280/strata"
import {createRoot} from "react-dom/client"
import {createRef, ref} from "lit/directives/ref.js"
import {shadow, useCss, useHost, useMount, useOnce, useRendered} from "@e280/sly"

import styleCss from "./style.css.js"
import {AssistantChat} from "./chat.js"
import type {EditorContext} from "../../../../context/context.js"

export const Assistant = shadow((context: EditorContext, open: Signal<boolean>) => {
	useCss(styleCss)
	useHost().hidden = !open()

	const container = useOnce(() => createRef<HTMLDivElement>())
	const rendered = useRendered()

	useMount(() => {
		let root: ReturnType<typeof createRoot> | undefined
		let disposed = false

		rendered.then(() => {
			if (disposed)
				return

			root = createRoot(container.value!)
			root.render(createElement(AssistantChat, {
				context,
				onClose: () => open(false),
			}))
		})

		return () => {
			disposed = true
			root?.unmount()
		}
	})

	return html`
		<link rel="stylesheet" href=${new URL("./assistant-ui.css", import.meta.url).href}>
		<div
			class="dark"
			${ref(container)}>
		</div>
	`
})

