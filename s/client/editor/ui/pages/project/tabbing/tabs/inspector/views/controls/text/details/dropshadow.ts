import {html} from "lit"

import type {TextDetailsProps} from "../view.js"
import {colorField, numberField, toggleField} from "./fields.js"

export const renderDropShadowDetails = ({style, update}: TextDetailsProps) => {
	const value = style.dropShadow
	const shadow = {
		distance: 5, blur: 5, angle: Math.PI / 4, alpha: 0.5, color: "#000000",
		...(typeof value === "object" ? value : {}),
	}
	const degrees = Math.round(shadow.angle * 180 / Math.PI)
	const set = (partial: Partial<typeof shadow>) => update({dropShadow: {...shadow, ...partial}})

	return html`
		<wa-details icon-placement="start">
			<span slot="summary"><wa-icon name="clone"></wa-icon>Drop Shadow</span>
			<div class="text-fields">
				${toggleField("Enabled", !!value, enabled => update({dropShadow: enabled ? shadow : false}))}
				<fieldset ?disabled=${!value} ?inert=${!value}>
					${colorField(shadow.color, color => set({color}))}
					${numberField("Alpha", shadow.alpha, alpha => set({alpha}), {min: 0, max: 1, step: 0.05})}
					${numberField("Angle (°)", degrees, angle => set({angle: angle * Math.PI / 180}), {min: 0, max: 360})}
					${numberField("Blur", shadow.blur, blur => set({blur}), {min: 0})}
					${numberField("Distance", shadow.distance, distance => set({distance}), {min: 0})}
				</fieldset>
			</div>
		</wa-details>
	`
}
