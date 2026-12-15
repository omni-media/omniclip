
import {html} from "lit"
import {FilterKey, valueOf, titleize, Filters} from "../utils.js"

export const renderFilterToolbar = (addFilter: (key: FilterKey) => void) => html`
	<wa-select
		size="small"
		class="choice-select"
		aria-label="Add filter"
		placeholder="Add filter"
		@change=${(event: Event) => {
			const value = valueOf(event)

			if (value)
				addFilter(value);

			(event.target as any).value = ""
		}}
	>
		${Filters.options.map(([key]) => html`
			<wa-option value=${key}>${titleize(key)}</wa-option>
		`)}
	</wa-select>
`
