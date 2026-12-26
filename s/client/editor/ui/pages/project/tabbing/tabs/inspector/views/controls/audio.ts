
import {css, html} from "lit"
import {shadow, useCss} from "@e280/sly"
import {Item} from "@omnimedia/omnitool"

import {SpeedControls} from "./speed.js"
import {TagControls} from "./tags/view.js"
import {valueOf} from "./filters/utils.js"
import {controlsStyles} from "./styles.css.js"
import {CaptionsControls} from "./captions/view.js"
import themeCss from "../../../../../../../../theme.css.js"
import type {Idx} from "../../../../../../../logic/parts/index.js"
import {ItemControlTabs, itemControlTabsCss} from "./control-tabs.js"
import {EditorContext} from "../../../../../../../../context/context.js"

import "@awesome.me/webawesome/dist/components/icon/icon.js"
import "@awesome.me/webawesome/dist/components/slider/slider.js"
import "@awesome.me/webawesome/dist/components/details/details.js"

export const audioStyles = css`
.visual-properties + .visual-properties {
	padding-top: 0;
}

.audio-row {
	display: grid;
	grid-template-columns: auto minmax(0, 1fr) 60px;
	align-items: center;
	gap: 10px;
	color: var(--inspector-muted);
	font-size: var(--font-size-xs);

	wa-slider { min-width: 0; }

	label {
		display: flex;
		align-items: center;
		gap: 4px;
		height: 28px;
		padding: 0 8px;
		background: var(--inspector-control);
		border-radius: 7px;

		&:focus-within { outline: 1px solid var(--prime); }
	}

	input {
		width: 100%;
		min-width: 0;
		padding: 0;
		border: none;
		outline: none;
		background: transparent;
		color: var(--inspector-text);
		font: inherit;
		text-align: right;
		appearance: textfield;

		&::-webkit-inner-spin-button,
		&::-webkit-outer-spin-button { appearance: none; }
	}
}

.audio-actions {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 6px;
	margin-top: 8px;

	wa-button::part(base) {
		min-height: 28px;
		height: 28px;
		border: 0;
		border-radius: 6px;
		background: var(--inspector-control);
		color: var(--inspector-text);
		font-size: var(--font-size-xs);
	}

	wa-button:hover::part(base) { background: #303030; }
}
`

export function AudioProperties(context: EditorContext, item: Idx.AudioItem) {
	const gain = item.gain
	const volume = Math.round(gain * 100)

	const setVolume = (value: number) =>
		context.session.edit(o => o.set<Idx.AudioItem>(item.id, {gain: Math.max(0, value) / 100}))

	return html`
		<div class="visual-properties">
			<wa-details open icon-placement="start">
				<span slot="summary"><wa-icon name="volume-high"></wa-icon>Audio</span>
				<div class="audio-row">
					<span>Volume</span>
					<wa-slider
						aria-label="Volume (%)"
						size="small"
						min="0"
						max="200"
						step="1"
						.value=${volume}
						@input=${(e: Event) => setVolume(Number(valueOf(e)))}
					></wa-slider>
					<label>
						<input
							type="number"
							aria-label="Volume (%)"
							min="0"
							max="200"
							.value=${String(volume)}
							@input=${(e: Event) => setVolume(Number(valueOf(e)))}
						/>
						%
					</label>
				</div>
				<div class="audio-actions">
					<wa-button size="small" variant="neutral" @click=${() => setVolume(0)}>
						<wa-icon slot="start" name="volume-xmark"></wa-icon>Mute
					</wa-button>
					<wa-button size="small" variant="neutral" @click=${() => setVolume(100)}>
						<wa-icon slot="start" name="rotate-left"></wa-icon>Reset
					</wa-button>
				</div>
			</wa-details>
		</div>
	`
}

export const AudioControls = shadow((context: EditorContext, item: Item.Audio) => {
	useCss(themeCss, controlsStyles, itemControlTabsCss, audioStyles)

	return html`
		${ItemControlTabs({
			properties: html`
				${AudioProperties(context, item)}
				${SpeedControls(context, item)}
				${TagControls(context, item.id)}
			`,
			effects: html`
				<div class="controls-group">
					<p class="muted">Audio effects are not wired yet.</p>
				</div>
			`,
			ai: html`
				${CaptionsControls(context, item)}
			`,
		})}
	`
})
