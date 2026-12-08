
import {html} from "lit"

import {renderScript} from "./script.js"
import {renderControls} from "./controls.js"
import type {AiVoiceoverController} from "../parts/voiceover.js"
import {formatTime} from "../../../../../../../utils/format-time.js"
import {cloudStore} from "../../../../../../../../../../logic/api/store.js"
import {formatCredits} from "../../../../../../../../../../logic/utils/credits.js"
import type {EditorContext} from "../../../../../../../../../../../context/context.js"

function downloadAudio(controller: AiVoiceoverController) {
	const blob = controller.getPendingAudio()
	if (!blob) return
	const url = URL.createObjectURL(blob)
	const link = document.createElement("a")
	link.href = url
	link.download = "AI voiceover.wav"
	link.click()
	setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function renderAccountMessage(controller: AiVoiceoverController, signedIn: boolean) {
	const status = cloudStore.state().balance
	const retry = (event: Event) => {
		event.preventDefault()
		void cloudStore.refreshBalance()
	}
	if (controller.hasPendingAudio) return null
	if (!signedIn)
		return html`<p>Sign in and subscribe to generate AI voiceovers. <a href="#/account">Open account</a></p>`
	if (cloudStore.state().loading && !status)
		return html`<p>Checking your account…</p>`
	if (!status)
		return html`<p>Could not load your credits. <a href="#" @click=${retry}>Retry</a></p>`
	if (!status.active || status.monthly + status.purchased <= 0) {
		const message = status.active ? "You are out of AI credits." : "Subscribe to use AI voiceovers."
		return html`<p>${message} <a href="#/account">Open account</a></p>`
	}
	return null
}

function renderStatus(controller: AiVoiceoverController) {
	const {phase, error} = controller
	const messages = {
		previewing: "Loading voice sample…",
		generating: "Generating voiceover…",
		saving: "Adding voiceover to the timeline…",
		failed: "Your generated audio is available to download.",
		idle: "",
	}
	const message = messages[phase()]
	return html`
		${message ? html`<p>${message}</p>` : null}
		${error() ? html`<p class="error" role="alert">${error()}</p>` : null}
	`
}

function renderFooter(controller: AiVoiceoverController, context: EditorContext, signedIn: boolean) {
	const {phase, text, save, generate} = controller
	const close = (event: Event) => {
		controller.phase("idle")
		void (event.currentTarget as HTMLElement).closest("wa-popover")?.hide()
	}
	if (phase() === "failed") return html`
		<div class="footer">
			<wa-button size="small" variant="neutral" @click=${() => downloadAudio(controller)}>Download audio</wa-button>
			<wa-button size="small" variant="neutral" @click=${close}>Close</wa-button>
			<wa-button size="small" variant="brand" @click=${save}>Retry adding</wa-button>
		</div>
	`

	const status = cloudStore.state().balance
	const ready = signedIn && status?.active && status.monthly + status.purchased > 0
	const busy = phase() !== "idle"
	const loading = phase() === "generating" || phase() === "saving"
	return html`
		<wa-button class="generate" size="small" variant="brand"
			?disabled=${busy || !ready || !text().trim()} ?loading=${loading} @click=${generate}>
			Generate at ${formatTime(context.session.$playhead(), {milliseconds: true})}
		</wa-button>
	`
}

export function renderAiVoiceover(controller: AiVoiceoverController, context: EditorContext, signedIn: boolean) {
	const accountMessage = renderAccountMessage(controller, signedIn)
	if (accountMessage) return html`<div class="body">${accountMessage}</div>`

	const {phase, playing, preview} = controller
	const status = cloudStore.state().balance
	const available = status ? status.monthly + status.purchased : 0
	const busy = phase() !== "idle"
	return html`
		<div class="body">
			${renderScript(controller, busy)}
			${renderControls(controller, busy)}
			<wa-button size="small" variant="neutral" ?disabled=${busy} @click=${preview}>
				<wa-icon slot="start" name=${playing() ? "stop" : "play"}></wa-icon>
				${playing() ? "Stop preview" : "Play voice sample"}
			</wa-button>
			<p>Voice samples use the default speed.</p>
			<p>${status ? `${formatCredits(available)} credits left. ` : ""}Voice generation uses credits.</p>
			${renderStatus(controller)}
			${renderFooter(controller, context, signedIn)}
		</div>
	`
}

