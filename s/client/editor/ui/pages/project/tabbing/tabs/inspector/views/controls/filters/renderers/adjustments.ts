
import {html} from "lit"
import type {Item} from "@omnimedia/omnitool"

import {Path, Schema} from "../utils.js"
import {createPropertyRenderer} from "./property.js"

export const renderFilterAdjustments = (props: {
	filter: Item.Filter
	setFilterParams: (filter: Item.Filter, path: Path, value: any) => void
}) => {
	const {def, schemaEntries, defaultParams} = Schema.meta(props.filter)

	if (!def)
		return html`<p class="empty-state">Filter settings unavailable.</p>`

	const renderProperty = createPropertyRenderer(
		props.filter,
		props.setFilterParams
	)

	return html`
		${schemaEntries.length
			? html`
				<div class="param-grid">
					${schemaEntries.map(([name, config]) =>
						renderProperty(
							name,
							config,
							[name],
							(props.filter.params ?? defaultParams)[name as keyof typeof props.filter.params],
						)
					)}
				</div>
			`
			: html`<p class="empty-state">This filter has no exposed parameters.</p>`}
	`
}

