
import {html} from "lit"

import {voices} from "../parts/constants.js"
import type {AiVoiceoverController} from "../parts/voiceover.js"

export function renderControls(controller: AiVoiceoverController, busy: boolean) {
	const {voice, rate, stopPreview} = controller
	const changeVoice = (event: Event) => {
		const select = event.currentTarget as HTMLElementTagNameMap["wa-select"]
		stopPreview()
		voice(String(select.value))
	}
	const changeRate = (event: Event) => {
		const slider = event.currentTarget as HTMLElementTagNameMap["wa-slider"]
		stopPreview()
		rate(slider.value)
	}
	return html`
		<div class="controls">
			<wa-select class="voice" size="small" aria-label="Voice"
				.value=${voice()} ?disabled=${busy} @change=${changeVoice}>
				${voices.map(item => html`<wa-option value=${item.id}>${item.label}</wa-option>`)}
			</wa-select>
			<div class="filled-slider">
				<wa-slider size="small" aria-label="Speaking speed" min="0.5" max="2" step="0.05"
					.value=${rate()} ?disabled=${busy} @input=${changeRate}
					.valueFormatter=${(value: number) => `${value.toFixed(2)} times`}
				></wa-slider>
				<span aria-hidden="true">Speed</span>
				<span aria-hidden="true">${rate().toFixed(2)}×</span>
			</div>
		</div>
	`
}

