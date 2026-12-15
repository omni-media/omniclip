
import {css, html} from "lit"
import "@awesome.me/webawesome/dist/components/icon/icon.js"

export const searchStyles = css`@layer view {
.search-bar {
	display: flex;
	align-items: center;
	gap: 8px;
	height: 32px;
	min-width: 0;
	padding: 0 10px;
	background: #1c1c1c;
	border-radius: 7px;
	color: #888;
	font-size: var(--font-size-xs);

	&:focus-within { outline: 1px solid #494949; }

	input {
		flex: 1;
		min-width: 0;
		background: transparent;
		border: none;
		outline: none;
		color: #ddd;
		font: inherit;
	}

	input::placeholder { color: #888; }
}
}`

export function renderSearch(label: string, value: string, update: (value: string) => void) {
	return html`
		<label class="search-bar">
			<wa-icon name="magnifying-glass"></wa-icon>
			<input type="search" aria-label=${label} placeholder=${label + "…"} .value=${value}
				@input=${(event: Event) => update((event.currentTarget as HTMLInputElement).value)}>
		</label>
	`
}

