
import {html, nothing} from "lit"

import type {Recorder} from "./parts/recorder.js"
import {formatTime} from "../../../../../../utils/format-time.js"

function renderSettings(recorder: Recorder, selectInput: (event: Event) => void) {
	const {input, inputs, needsPermission, muteTimeline} = recorder
	const busy = recorder.phase() !== "idle"

	return html`
		<p>Record narration at the playhead position.</p>
		<wa-select size="small" aria-label="Microphone" .value=${input()} ?disabled=${busy} @change=${selectInput}>
			<wa-icon slot="start" name="microphone"></wa-icon>
			<wa-option value="default">System default</wa-option>
			${inputs().map(device => html`<wa-option value=${device.deviceId}>${device.label}</wa-option>`)}
			${needsPermission() ? html`<wa-option value="request-access">Allow access to list microphones…</wa-option>` : nothing}
		</wa-select>
		<wa-checkbox size="small" .checked=${muteTimeline()} ?disabled=${busy}
			@change=${(event: Event) => muteTimeline((event.target as HTMLInputElement).checked)}>
			Mute timeline audio
		</wa-checkbox>
	`
}

export function renderRecorderBody(recorder: Recorder, selectInput: (event: Event) => void) {
	const phase = recorder.phase()
	const error = recorder.error()
	let content
	if (phase === "saving") content = html`<p>Adding recording to the timeline…</p>`
	else if (phase === "failed") content = html`<p>Could not finish saving the recording.</p>`
	else content = renderSettings(recorder, selectInput)

	return html`
		<div class="body">
			${content}
			${error ? html`<p class="error" role="alert">${error}</p>` : nothing}
		</div>
	`
}

function renderAction(recorder: Recorder, playhead: Parameters<typeof formatTime>[0]) {
	const phase = recorder.phase()
	switch (phase) {
		case "saving":
		case "failed":
			return html`
				<wa-button size="small" variant="brand" ?loading=${phase === "saving"}
					?disabled=${phase === "saving"} @click=${recorder.save}>
					${phase === "saving" ? "Saving…" : "Retry"}
				</wa-button>
			`
		case "requesting":
		case "recording":
		case "stopping":
			return html`
				<wa-button size="small" variant="danger" ?disabled=${phase !== "recording"} @click=${recorder.stop}>
					${phase === "requesting" ? "Requesting microphone…" : "Stop recording"}
				</wa-button>
			`
		case "idle":
			return html`
				<wa-button class="record" size="small" variant="brand" @click=${recorder.start}>
					<wa-icon slot="start" name="microphone"></wa-icon>
					Record at ${formatTime(playhead, {milliseconds: true})}
				</wa-button>
			`
	}
}

export function renderRecorderFooter(recorder: Recorder, playhead: Parameters<typeof formatTime>[0], close: () => void) {
	const phase = recorder.phase()
	return html`
		<div class="footer">
			${phase !== "idle" ? html`
				<wa-button size="small" variant="neutral" ?disabled=${phase === "saving"} @click=${close}>
					${phase === "failed" ? "Discard" : "Cancel"}
				</wa-button>
			` : nothing}
			${renderAction(recorder, playhead)}
		</div>
	`
}

