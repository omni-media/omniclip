import {html} from "lit"

import type {TextDetailsProps} from "../view.js"
import {choiceField, numberField, toggleField} from "./fields.js"

export const renderMultilineDetails = ({style, options, update}: TextDetailsProps) => {
	return html`
		<wa-details icon-placement="start">
			<span slot="summary"><wa-icon name="align-justify"></wa-icon>Multiline</span>
			<div class="text-fields">
				${choiceField("Alignment", style.align, options.align, align => update({align}))}
				${choiceField("Whitespace", style.whiteSpace, options.whiteSpace, whiteSpace => update({whiteSpace}))}
				${toggleField("Word wrap", style.wordWrap, wordWrap => update({wordWrap}))}
				${toggleField("Break words", style.breakWords, breakWords => update({breakWords}))}
				${numberField("Wrap width", style.wordWrapWidth, wordWrapWidth => update({wordWrapWidth}))}
			</div>
		</wa-details>
	`
}
