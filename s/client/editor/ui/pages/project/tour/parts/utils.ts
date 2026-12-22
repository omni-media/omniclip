
import {autoPlacement, autoUpdate, computePosition, flip, offset, shift} from "@floating-ui/dom"

import type {TourStep} from "../types.js"

export function toolbarRoot(page: ShadowRoot) {
	return page.querySelector(".viewport-panel > sly-shadow")?.shadowRoot
		?.querySelector('[view="timeline-toolbar"]')?.shadowRoot
}

export function highlight(target: HTMLElement, card: HTMLElement, ring: HTMLElement) {
	let active = true
	const stop = autoUpdate(target, card, async () => {
		const {x, y, width, height} = target.getBoundingClientRect()
		Object.assign(ring.style, {
			left: x - 3 + "px", top: y - 3 + "px",
			width: width + 6 + "px", height: height + 6 + "px",
		})
		const point = await computePosition(target, card, {
			strategy: "fixed",
			placement: ring.popover ? "right" : "bottom",
			middleware: [offset(14), ring.popover ? flip({fallbackPlacements: ["left", "top", "bottom"]}) : autoPlacement(), shift({padding: 8, crossAxis: true})],
		})
		if (!active) return
		card.style.left = point.x + "px"
		card.style.top = point.y + "px"
	})
	return () => {
		active = false
		stop()
	}
}

export function positionCard(root: ShadowRoot, page: ShadowRoot, step: TourStep, voiceTarget?: HTMLElement | null) {
	const card = root.querySelector<HTMLElement>("article")!
	const ring = root.querySelector<HTMLElement>(".spotlight")!
	if (ring.popover && !ring.matches(":popover-open")) {
		card.hidePopover()
		ring.showPopover()
	}
	if (!card.matches(":popover-open")) card.showPopover()
	card.querySelector<HTMLElement>(".next")?.focus({preventScroll: true})
	if (!step.target) {
		card.style.removeProperty("left")
		card.style.removeProperty("top")
		return
	}
	const target = voiceTarget ?? page.querySelector<HTMLElement>(step.target)
		?? toolbarRoot(page)?.querySelector<HTMLElement>(step.target)
	if (target) return highlight(target, card, ring)
}
