
import {html} from "lit"
import {shadow, useCss, useMount, useOnce, useShadow} from "@e280/sly"

import styleCss from "./style.css.js"
import voiceoverCss from "../style.css.js"
import {Recorder} from "./parts/recorder.js"
import themeCss from "../../../../../../../../../../theme.css.js"
import panelCss from "../../../../../../../../../css/panel.css.js"
import {renderRecorderBody, renderRecorderFooter} from "./renderers.js"
import type {EditorContext} from "../../../../../../../../../../context/context.js"

import "@awesome.me/webawesome/dist/components/switch/switch.js"
import "@awesome.me/webawesome/dist/components/button/button.js"
import "@awesome.me/webawesome/dist/components/option/option.js"
import "@awesome.me/webawesome/dist/components/select/select.js"
import "@awesome.me/webawesome/dist/components/popover/popover.js"

export const VoiceRecorder = shadow((context: EditorContext) => {
	useCss(themeCss, panelCss, voiceoverCss, styleCss)
	const root = useShadow()
	const recorder = useOnce(() => new Recorder(context, () => close()))
	useMount(() => () => recorder.dispose())

	const close = () => {
		recorder.reset()
		void root.querySelector("wa-popover")?.hide()
	}

	const selectInput = (event: Event) => {
		const select = event.currentTarget as HTMLElementTagNameMap["wa-select"]
		if (select.value === "request-access") {
			select.value = recorder.input()
			void recorder.requestMicrophoneAccess()
		}
		else recorder.input(String(select.value))
	}

	return html`
		<button id="record-voiceover" class="trigger" title="Record voiceover" aria-label="Record voiceover">
			<wa-icon name="microphone" aria-hidden="true"></wa-icon>
			Record
		</button>
		<wa-popover for="record-voiceover" placement="top-start" without-arrow
			@wa-show=${() => { void recorder.refreshInputs().catch(() => {}) }}
			@wa-hide=${(event: Event) => { if (recorder.phase() !== "idle") event.preventDefault() }}>
			<h3>Voiceover</h3>
			${renderRecorderBody(recorder, selectInput)}
			${renderRecorderFooter(recorder, context.session.$playhead(), close)}
		</wa-popover>
	`
})

