import {html} from "lit"

import type {TextDetailsProps} from "../view.js"
import {choiceField, numberField} from "./fields.js"

export const renderLayoutDetails = ({style, options, update}: TextDetailsProps) => {
	return html`
		<wa-details icon-placement="start">
			<span slot="summary"><wa-icon name="arrows-left-right"></wa-icon>Layout</span>
			<div class="text-fields">
				${numberField("Letter spacing", style.letterSpacing, letterSpacing => update({letterSpacing}))}
				${numberField("Line height", style.lineHeight, lineHeight => update({lineHeight}))}
				${numberField("Leading", style.leading, leading => update({leading}))}
				${choiceField("Baseline", style.textBaseline, options.textBaseline, textBaseline => update({textBaseline}))}
			</div>
		</wa-details>
	`
}
