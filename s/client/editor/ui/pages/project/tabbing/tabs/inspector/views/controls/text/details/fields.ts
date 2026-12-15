import {html} from "lit"
import {Color, type ColorSource} from "pixi.js"

import "@awesome.me/webawesome/dist/components/color-picker/color-picker.js"
import "@awesome.me/webawesome/dist/components/select/select.js"
import "@awesome.me/webawesome/dist/components/option/option.js"
import "@awesome.me/webawesome/dist/components/switch/switch.js"

export function numberField(label: string, value: number | string, update: (value: number) => void,
	{min, max, step = 1}: {min?: number, max?: number, step?: number} = {}) {
	return html`
		<label>
			${label}
			<input type="number" min=${min} max=${max} step=${step} .value=${String(value)}
				@input=${(event: Event) => {
					const input = event.currentTarget as HTMLInputElement
					if (Number.isFinite(input.valueAsNumber)) update(input.valueAsNumber)
				}}>
		</label>
	`
}

export function choiceField<T extends string>(label: string, value: T, options: readonly T[], update: (value: T) => void) {
	return html`
		<label>
			${label}
			<wa-select size="small" aria-label=${label} .value=${value}
				@change=${(event: Event) => update((event.currentTarget as HTMLSelectElement).value as T)}>
				${options.map(option => html`<wa-option value=${option}>${option}</wa-option>`)}
			</wa-select>
		</label>
	`
}

export function toggleField(label: string, checked: boolean, update: (checked: boolean) => void) {
	return html`
		<label>
			${label}
			<wa-switch size="small" aria-label=${label} .checked=${checked}
				@change=${(event: Event) => update((event.currentTarget as HTMLInputElement).checked)}>
			</wa-switch>
		</label>
	`
}

export function colorField(value: ColorSource, update: (color: string) => void, opacity = false) {
	const color = new Color(value)
	const hex = color.alpha < 1 ? color.toHexa() : color.toHex()
	return html`
		<label>
			Color
			<span class="color-field">
				<wa-color-picker size="small" format="hex" aria-label="Color" without-format-toggle
					?opacity=${opacity} .value=${hex}
					@input=${(event: Event) => update((event.currentTarget as HTMLInputElement).value)}>
				</wa-color-picker>
				${hex}
			</span>
		</label>
	`
}
