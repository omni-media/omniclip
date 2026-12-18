import {disposer} from "@e280/stz"
import {shadow, useCss, useMount, useShadow} from "@e280/sly"

import styleCss from "../style.css.js"
import themeCss from "../../../../../theme.css.js"
import {mcpStep} from "../constants.js"
import {highlight} from "./utils.js"
import {renderCard} from "../renderers/card.js"
import type {TourGuide} from "../types.js"

export async function showMcpGuide(page: ShadowRoot, openMcp: (renderGuide: TourGuide) => Promise<void>, finish: () => void, next: () => void) {
	let action: (() => void) | undefined
	await openMcp((settings, cancel) => McpGuide(page, settings, callback => {
		action = callback
		cancel()
	}, finish, next))
	action?.()
}

const McpGuide = shadow((page: ShadowRoot, settings: ShadowRoot, leave: (action?: () => void) => void, finish: () => void, next: () => void) => {
	useCss(themeCss, styleCss)
	const root = useShadow()
	useMount(() => {
		const dispose = disposer()
		const show = () => {
			const target = settings.querySelector<HTMLElement>(mcpStep.target)
			if (!target?.isConnected) return
			const card = root.querySelector<HTMLElement>("article")!
			const ring = root.querySelector<HTMLElement>(".spotlight")!
			ring.showPopover()
			card.showPopover()
			dispose.schedule(highlight(target, card, ring))
		}
		const frame = requestAnimationFrame(() => {
			const dialog = page.querySelector("wa-dialog")
			if (!dialog) return
			if (dialog.shadowRoot?.querySelector(":modal")) show()
			else {
				dialog.addEventListener("wa-after-show", show, {once: true})
				dispose.schedule(() => dialog.removeEventListener("wa-after-show", show))
			}
		})
		return dispose.schedule(() => cancelAnimationFrame(frame))
	})

	return renderCard(mcpStep, 0, {
		go: () => leave(next),
		finish: () => leave(finish),
		back: () => leave(),
	})
})
