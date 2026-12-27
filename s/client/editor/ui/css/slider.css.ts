import {css} from "lit"

export default css`
.filled-slider {
	display: grid;
	grid-template-columns: minmax(0, 1fr) auto;
	align-items: center;
	font-size: var(--font-size-xs);

	wa-slider {
		grid-area: 1 / 1 / 2 / -1;
		--track-size: 28px;
		--thumb-width: 2px;
		--thumb-height: 60%;
	}

	wa-slider::part(track) {
		background: var(--inspector-control, #242424);
		border-radius: 6px;
		overflow: hidden;
		cursor: ew-resize;
	}

	wa-slider::part(indicator) {
		background: #393939;
		border-radius: 0;
	}

	wa-slider::part(thumb) {
		background: #888;
		border: none;
		border-radius: 1px;
		box-shadow: none;
		cursor: ew-resize;
	}

	&:focus-within {
		border-radius: 6px;
		outline: 1px solid var(--prime);
	}

	& > span {
		grid-row: 1;
		z-index: 1;
		pointer-events: none;
		padding-inline: 10px;
		font-variant-numeric: tabular-nums;
		color: #eee;
	}

	& > span:first-of-type {
		grid-column: 1;
		color: #bbb;
	}

	& > span + span {
		grid-column: 2;
	}
}
`
