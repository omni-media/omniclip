import {css} from "lit"

export default css`
.compositing-controls {
	display: flex;
	flex-direction: column;
	gap: 6px;
}

.control-row {
	display: flex;
	align-items: center;
	gap: 8px;
}

label {
	flex-shrink: 0;
	font-size: var(--font-size-xs);
	color: var(--inspector-muted);
	text-align: right;
}

.filled-slider input {
	pointer-events: auto;
	width: 4ch;
	background: transparent;
	border: none;
	color: inherit;
	font: inherit;
	text-align: right;
	appearance: textfield;
}

.filled-slider input::-webkit-inner-spin-button,
.filled-slider input::-webkit-outer-spin-button {
	appearance: none;
	margin: 0;
}

.blend-select::part(combobox) {
	min-height: 28px;
	height: 28px;
}

.blend-select {
	min-width: 0;
	flex: 1;
}

`
