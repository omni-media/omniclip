
import {css, html} from "lit"
import {shadow, useCss} from "@e280/sly"
import type WaNumberInput from "@awesome.me/webawesome/dist/components/number-input/number-input.js"

import cropStyles from "./crop/style.css.js"
import {controlsStyles} from "./styles.css.js"
import themeCss from "../../../../../../../../theme.css.js"
import type {Idx} from "../../../../../../../logic/parts/index.js"
import {EditorContext} from "../../../../../../../../context/context.js"
import {findFade, presetDuration, replacePreset, setPresetDuration, type PresetDirection} from "../../../../../../../logic/parts/anims.js"

import "@awesome.me/webawesome/dist/components/icon/icon.js"
import "@awesome.me/webawesome/dist/components/details/details.js"
import "@awesome.me/webawesome/dist/components/number-input/number-input.js"

const style = css`
	.fade-input { min-width: 0; }
	.fade-input::part(input) {
		min-width: 0;
		padding: 0;
		text-align: right;
	}
	.fade-input::part(start), .fade-input::part(end) { margin: 0; }
	.fade-label {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		color: var(--wa-form-control-placeholder-color, #777);
		font-size: var(--font-size-xs);
	}
	.fade-unit {
		margin-left: 4px;
		color: var(--inspector-muted);
		font-size: var(--font-size-xs);
	}
`

export const FadesControls = shadow((context: EditorContext, item: Idx.AudioItem) => {
	useCss(themeCss, controlsStyles, cropStyles, style)

	const session = context.session
	const items = session.timeline.state.items
	const fadeDuration = (direction: PresetDirection) =>
		presetDuration(findFade(item, items, direction))

	const setFade = (direction: PresetDirection, event: Event) => {
		const input = event.currentTarget as WaNumberInput
		const seconds = Number(input.value)
		if (!Number.isFinite(seconds)) return

		session.edit(o => {
			const current = o.require<Idx.AudioItem>(item.id)
			if (!current) return
			const old = findFade(current, o.timeline.items, direction)
			const duration = Math.max(0, Math.round(seconds * 1000))
			input.value = String(duration / 1000)
			if (duration === 0) {
				replacePreset(o, current, old)
			} else if (old) {
				setPresetDuration(o.timeline, current, old, duration)
			} else {
				const animation = direction === "in"
					? o.animate.audioPresets.fadeIn.makeEnter({duration})
					: o.animate.audioPresets.fadeOut.makeExit({duration})
				replacePreset(o, current, undefined, animation)
			}
		})
	}

	return html`
		<div class="visual-properties">
			<wa-details open icon-placement="start">
				<span slot="summary"><wa-icon name="volume-high"></wa-icon>Fades</span>
				<div class="crop-controls">
					${([['in', 'Fade in'], ['out', 'Fade out']] as const).map(([direction, label]) => html`
						<wa-number-input class="crop-input fade-input" size="small" without-steppers
							min="0" step="0.1"
							aria-label=${`${label} in seconds`} .value=${String(fadeDuration(direction) / 1000)}
							@change=${(event: Event) => setFade(direction, event)}>
							<span slot="start" class="fade-label">${direction === "in" ? "In" : "Out"}</span>
							<span slot="end" class="fade-unit">s</span>
						</wa-number-input>
					`)}
				</div>
			</wa-details>
		</div>
	`
})

