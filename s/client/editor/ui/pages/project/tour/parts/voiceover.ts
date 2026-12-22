import {disposer, ev} from "@e280/stz"
import {useMount, useOnce, useSignal} from "@e280/sly"

import {toolbarRoot} from "./utils.js"
import {narration} from "../constants.js"

type Voice = keyof typeof narration

export function useVoiceGuide(page: ShadowRoot) {
	const active = useSignal<Voice | null>(null)
	const mode = active()
	const dispose = useOnce(disposer)
	useMount(() => dispose)

	function panelFor(name: Voice) {
		const selector = `[view="${narration[name].target}"]`
		return toolbarRoot(page)?.querySelector(selector)?.shadowRoot?.querySelector("wa-popover")
	}

	async function show(name: Voice, button: HTMLButtonElement) {
		const panel = panelFor(name)
		if (!panel) return
		await panel.show()
		if (!panel.open || !button.isConnected) return

		active(name)
		dispose()
		dispose.schedule(ev<"wa-after-hide">(panel, {
			"wa-after-hide"(event: Event) {
				if (event.target !== panel) return
				dispose()
				if (active() === name) active(null)
			},
		}))
	}

	function leave() {
		const current = active()
		if (!current) return
		active(null)
		dispose()
		void panelFor(current)?.hide()
	}

	return {
		step: mode ? narration[mode] : null,
		target: mode ? panelFor(mode)?.body : null,
		show, leave,
	}
}
