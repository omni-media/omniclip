
import {ev} from "@e280/stz"
import {shadow, useCss, useMount, useOnce, useRendered, useShadow, useSignal} from "@e280/sly"

import styleCss from "./style.css.js"
import themeCss from "../../../../theme.css.js"
import {showMcpGuide} from "./parts/mcp.js"
import type {TourGuide} from "./types.js"
import {renderCard} from "./renderers/card.js"
import {useVoiceGuide} from "./parts/voiceover.js"
import {steps, tourKey} from "./constants.js"
import {highlight, toolbarRoot} from "./parts/utils.js"
import type {TabManager} from "../../../logic/parts/tab-manager.js"

export const EditorTour = shadow((page: ShadowRoot, tabs: TabManager, close: () => void, openMcp: (renderGuide: TourGuide) => Promise<void>) => {
	useCss(themeCss, styleCss)
	const root = useShadow()
	const index = useSignal(0)
	const voice = useVoiceGuide(page)
	const step = voice.step ?? steps[index()]
	const rendered = useRendered()

	const startTab = useOnce(() => tabs.activeTabId())
	const position = useOnce(() => ({stop: () => {}, settingsOpen: false}))

	function finish() {
		voice.leave()
		localStorage.setItem(tourKey, "seen")
		tabs.switchTo(startTab)
		close()
		page.querySelector<HTMLElement>(".tour-trigger")?.focus()
	}

	function go(next: number) {
		voice.leave()
		const tab = steps[next].tab
		if (tab) tabs.switchTo(tab)
		index(next)
	}

	useMount(() => ev<"keydown">(window, {
		keydown(event: KeyboardEvent) {
			if (event.key === "Escape" && !page.querySelector("wa-dialog[open]")) finish()
		},
	}))

	useMount(() => ev<"click">(page, {
		click(event: Event) {
			if (event.composedPath().some(el => el instanceof Element && el.matches(".export"))) finish()
		},
	}))

	useMount(() => () => position.stop())

	rendered.then(() => {
		position.stop()
		const card = root.querySelector<HTMLElement>("article")!
		const ring = root.querySelector<HTMLElement>(".spotlight")!
		if (position.settingsOpen) return
		if (voice.step && !ring.matches(":popover-open")) {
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

		const target = voice.step ? voice.target
			: page.querySelector<HTMLElement>(step.target) ?? toolbarRoot(page)?.querySelector<HTMLElement>(step.target)
		if (!target) return
		position.stop = highlight(target, card, ring)
	})

	async function onCardClick(event: Event) {
		if (!(event.target instanceof Element)) return
		const button = event.target.closest("button")
		if (!button) return
		const name = button.value
		if (name === "record" || name === "ai") {
			event.stopPropagation()
			return voice.show(name, button)
		}
		if (!button.matches(".inline-link")) return
		const card = root.querySelector<HTMLElement>("article")!
		position.settingsOpen = true
		card.hidePopover()
		try {
			await showMcpGuide(page, openMcp, finish, () => go(1))
		}
		finally {
			position.settingsOpen = false
			if (card.isConnected && !card.matches(":popover-open")) card.showPopover()
		}
	}

	return renderCard(step, index(), {go, finish, onCardClick, back: voice.step ? voice.leave : undefined})
})

