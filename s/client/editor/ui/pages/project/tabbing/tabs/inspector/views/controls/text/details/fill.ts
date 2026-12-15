import {html} from "lit"

import type {TextDetailsProps} from "../view.js"
import {colorField} from "./fields.js"

export const renderFillDetails = ({style, update}: TextDetailsProps) => {
	const fill = typeof style.fill === "string" || typeof style.fill === "number" ? style.fill : "#ffffff"
	return html`
		<wa-details icon-placement="start">
			<span slot="summary"><wa-icon name="fill-drip"></wa-icon>Fill</span>
			<div class="text-fields">
				${colorField(fill, color => update({fill: color}), true)}
			</div>
		</wa-details>
	`
}
