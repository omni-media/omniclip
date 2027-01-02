
import {html} from "lit"
import {shadow, useCss} from "@e280/sly"
import {animationPresets, type AnimationPreset} from "@omnimedia/omnitool"
import type WaSelect from "@awesome.me/webawesome/dist/components/select/select.js"
import type WaNumberInput from "@awesome.me/webawesome/dist/components/number-input/number-input.js"

import styleCss from "./style.css.js"
import {controlsStyles} from "../styles.css.js"
import {clamp} from "../../../../../utils/math.js"
import themeCss from "../../../../../../../../../theme.css.js"
import {getPresetEntries, type PresetItem, seconds} from "./utils.js"
import {EditorContext} from "../../../../../../../../../context/context.js"
import {findVisualPresets, replacePreset, setPresetDuration, type PresetDirection} from "../../../../../../../../logic/parts/anims.js"

import "@awesome.me/webawesome/dist/components/icon/icon.js"
import "@awesome.me/webawesome/dist/components/select/select.js"
import "@awesome.me/webawesome/dist/components/option/option.js"
import "@awesome.me/webawesome/dist/components/details/details.js"
import "@awesome.me/webawesome/dist/components/number-input/number-input.js"

export const AnimationsControls = shadow((context: EditorContext, item: PresetItem) => {
	useCss(themeCss, controlsStyles, styleCss)

	const session = context.session
	const items = session.timeline.state.items
	const currentItem = items.find(entry => entry.id === item.id) as PresetItem | undefined ?? item
	const maxDuration = Math.max(0.1, currentItem.duration / 1000)

	const addPreset = (direction: PresetDirection, name: AnimationPreset) => {
		session.edit(o => {
			const current = o.require<PresetItem>(item.id)
			if (!current || findVisualPresets(current, o.timeline.items, direction).some(entry => entry.label === animationPresets[name].label)) return
			const action = o.animate.presets[name]
			const animation = direction === "in" ? action.makeEnter() : action.makeExit()
			replacePreset(o, current, undefined, animation)
		})
	}

	const editPreset = (direction: PresetDirection, id: string, duration?: number) => {
		session.edit(o => {
			const current = o.require<PresetItem>(item.id)
			if (!current) return
			const animation = findVisualPresets(current, o.timeline.items, direction).find(entry => entry.id === id)
			if (!animation) return
			if (duration === undefined) replacePreset(o, current, animation)
			else setPresetDuration(o.timeline, current, animation, Math.min(duration, current.duration))
		})
	}

	const onPresetChange = (direction: PresetDirection) => (event: Event) => {
		const select = event.target as WaSelect
		const value = select.value as AnimationPreset
		if (value) addPreset(direction, value)
		select.value = ""
	}

	const onDurationChange = (direction: PresetDirection, id: string) => (event: Event) => {
		const value = Number((event.target as WaNumberInput).value)
		if (Number.isFinite(value))
			editPreset(direction, id, Math.round(clamp(value, 0.1, maxDuration) * 1000))
	}

	const onRemovePreset = (direction: PresetDirection, id: string) => () => editPreset(direction, id)

	const renderMode = (direction: PresetDirection) => {
		const applied = findVisualPresets(currentItem, items, direction)
		return html`
			<div class="animation-mode">
				<div class="mode-heading">${direction === "in" ? "Enter" : "Exit"}</div>
				<wa-select size="small" class="choice-select" placeholder="Add animation"
					aria-label=${`Add ${direction === "in" ? "enter" : "exit"} animation`}
					@change=${onPresetChange(direction)}>
					${getPresetEntries(direction).map(([name, preset]) => html`
						<wa-option value=${name} ?disabled=${applied.some(entry => entry.label === preset.label)}>${preset.label}</wa-option>
					`)}
				</wa-select>
				${applied.length ? html`
					<div class="applied-list">
						${applied.map(animation => {
							const label = animation.label ?? "Animation"
							return html`<div class="applied-row">
								<span class="applied-name">${label}</span>
								<wa-number-input class="duration-input" size="small" min="0.1" max=${maxDuration} step="0.1"
									aria-label=${`${label} duration in seconds`} .value=${String(seconds(Math.min(animation.anchor.duration, currentItem.duration)))}
									@change=${onDurationChange(direction, animation.id)}><span slot="end">s</span></wa-number-input>
								<button type="button" class="remove-button" aria-label=${`Remove ${label}`}
									title=${`Remove ${label}`} @click=${onRemovePreset(direction, animation.id)}><wa-icon name="trash"></wa-icon></button>
							</div>`
						})}
					</div>
				` : null}
			</div>
		`
	}

	return html`
		<div class="visual-properties">
			<wa-details open icon-placement="start">
				<span slot="summary"><wa-icon name="film"></wa-icon>Animations</span>
				${renderMode("in")}
				${renderMode("out")}
			</wa-details>
		</div>
	`
})

