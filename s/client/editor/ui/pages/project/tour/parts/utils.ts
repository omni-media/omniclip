import {autoPlacement, autoUpdate, computePosition, flip, offset, shift} from "@floating-ui/dom"

export function toolbarRoot(page: ShadowRoot) {
	return page.querySelector(".viewport-panel > sly-shadow")?.shadowRoot
		?.querySelector('[view="timeline-toolbar"]')?.shadowRoot
}

export function highlight(target: HTMLElement, card: HTMLElement, ring: HTMLElement) {
	return autoUpdate(target, card, async () => {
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
		card.style.left = point.x + "px"
		card.style.top = point.y + "px"
	})
}
