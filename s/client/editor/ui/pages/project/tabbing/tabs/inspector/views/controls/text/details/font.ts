import {html} from "lit"

import type {TextDetailsProps} from "../view.js"
import {choiceField, numberField} from "./fields.js"

export const renderFontDetails = ({style, options, update}: TextDetailsProps) => {
	return html`
		<wa-details icon-placement="start">
			<span slot="summary"><wa-icon name="font"></wa-icon>Font</span>
			<div class="text-fields">
				<label>
					Family
					<input type="text" .value=${String(style.fontFamily)}
						@input=${(e: Event) => update({fontFamily: (e.currentTarget as HTMLInputElement).value})}>
				</label>
				${numberField("Size", style.fontSize, fontSize => update({fontSize}), {min: 1, max: 9999})}
				${choiceField("Weight", style.fontWeight, options.fontWeight, fontWeight => update({fontWeight}))}
				${choiceField("Style", style.fontStyle, options.fontStyle, fontStyle => update({fontStyle}))}
				${choiceField("Variant", style.fontVariant, options.fontVariant, fontVariant => update({fontVariant}))}
			</div>
		</wa-details>
	`
}
