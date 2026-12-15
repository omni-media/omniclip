import {html} from "lit"
import type {StrokeStyle} from "pixi.js"

import type {TextDetailsProps} from "../view.js"
import {choiceField, colorField, numberField} from "./fields.js"

export const renderStrokeDetails = ({style, update}: TextDetailsProps) => {
	const stroke: StrokeStyle = style.stroke && typeof style.stroke === "object" && "width" in style.stroke
		? style.stroke as StrokeStyle
		: {color: "#ffffff", width: 1}
	const set = (partial: Partial<StrokeStyle>) => update({stroke: {...stroke, ...partial}})

	return html`
		<wa-details icon-placement="start">
			<span slot="summary"><wa-icon name="pen-nib"></wa-icon>Stroke</span>
			<div class="text-fields">
				${colorField(stroke.color ?? "#ffffff", color => set({color}))}
				${numberField("Width", stroke.width ?? 1, width => set({width}), {min: 0, step: 0.5})}
				${choiceField("Join", stroke.join ?? "miter", ["miter", "round", "bevel"] as const, join => set({join}))}
				${numberField("Miter limit", stroke.miterLimit ?? 10, miterLimit => set({miterLimit}), {min: 0, step: 0.1})}
			</div>
		</wa-details>
	`
}
