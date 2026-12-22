
import {disposer, ev} from "@e280/stz"
import {shadow, useCss, useMount, useOnce, useRendered, useShadow, useSignal} from "@e280/sly"

import styleCss from "./style.css.js"
import type {TourGuide} from "./types.js"
import {showMcpGuide} from "./parts/mcp.js"
import {steps, tourKey} from "./constants.js"
import {positionCard} from "./parts/utils.js"
import {renderCard} from "./renderers/card.js"
import themeCss from "../../../../theme.css.js"
import {useVoiceGuide} from "./parts/voiceover.js"
import type {EditorContext} from "../../../../context/context.js"
import {createExamples, openInspectorTab} from "./parts/example.js"

export const EditorTour = shadow((page: ShadowRoot, context: EditorContext, close: () => void, openMcp: (renderGuide: TourGuide) => Promise<void>) => {
	useCss(themeCss, styleCss)
	const {tabs} = context
	const root = useShadow()
	const index = useSignal(0)
	const voice = useVoiceGuide(page)
	const step = voice.step ?? steps[index()]
	const rendered = useRendered()

	const startTab = useOnce(() => tabs.activeTabId())
	const position = useOnce(() => ({stop: undefined as (() => void) | undefined, settingsOpen: false, closed: false, advancing: false, frame: 0}))
	const examples = useOnce(() => createExamples(context))

	function cleanup() {
		if (position.closed) return
		position.closed = true
		cancelAnimationFrame(position.frame)
		position.stop?.()
		voice.leave()
		examples.dispose()
	}

	function finish() {
		if (position.closed) return
		cleanup()
		localStorage.setItem(tourKey, "seen")
		tabs.switchTo(startTab)
		close()
		page.querySelector<HTMLElement>(".tour-trigger")?.focus()
	}

	async function go(next: number) {
		if (position.closed || position.advancing) return
		position.advancing = true
		cancelAnimationFrame(position.frame)
		try {
			voice.leave()
			const step = steps[next]
			await examples.select(step)
			if (position.closed) return
			if (step.tab) tabs.switchTo(step.tab)
			index(next)
			if (step.inspectorTab)
				position.frame = requestAnimationFrame(() => openInspectorTab(page, step.inspectorTab!))
		}
		finally {
			position.advancing = false
		}
	}

	useMount(() => {
		const onExport = (event: Event) => {
			if (event.composedPath().some(el => el instanceof Element && el.matches(".export"))) finish()
		}
		page.addEventListener("click", onExport, true)
		return disposer().schedule(
			cleanup,
			ev<"keydown">(window, {
				keydown(event: KeyboardEvent) {
					if (event.key === "Escape" && !page.querySelector("wa-dialog[open]")) finish()
				},
			}),
			() => page.removeEventListener("click", onExport, true),
		)
	})

	rendered.then(() => {
		if (position.closed || position.settingsOpen) return
		position.stop?.()
		position.stop = positionCard(root, page, step, voice.target)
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

