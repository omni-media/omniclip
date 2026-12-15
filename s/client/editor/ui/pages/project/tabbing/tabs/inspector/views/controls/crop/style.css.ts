import {css} from "lit"

export default css`
.crop-controls {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 6px;
}

.crop-input::part(base) {
	height: 28px;
	padding-inline: 8px;
}

.crop-input::part(input) {
	text-align: right;
}

.prefix {
	color: var(--inspector-muted);
	font-size: var(--font-size-xs);
	text-transform: capitalize;
}
`
