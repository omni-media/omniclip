
import {css} from "lit"

export default css`
.visual-properties { padding-top: 0; }

.animation-mode {
	display: grid;
	gap: 6px;

	& + & {
		margin-top: 12px;
		padding-top: 10px;
		border-top: 1px solid var(--inspector-divider);
	}
}

.mode-heading {
	font-size: var(--font-size-xs);
	font-weight: 600;
	color: var(--inspector-text);
}

.preset-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 0.35em;
}

.preset-button {
	min-width: 0;
	min-height: 28px;
	padding: 4px;
	border: 1px solid transparent;
	border-radius: 7px;
	background: var(--inspector-control);
	color: var(--inspector-muted);
	font-size: var(--font-size-xs);
	line-height: 1;
	cursor: pointer;
	transition: background 0.15s ease, color 0.15s ease;

	&:hover {
		color: var(--inspector-text);
		background: #303030;
	}

	&[data-active] {
		color: var(--inspector-text);
		background: #393939;
		border-color: #ffffff14;
	}
}

.preset-button:focus-visible {
	outline: 2px solid var(--prime);
	outline-offset: 2px;
}

.duration-row {
	display: grid;
	grid-template-columns: auto minmax(0, 148px);
	justify-content: space-between;
	gap: 8px;
	align-items: center;

	.duration-label,
	[slot="end"] {
		color: var(--inspector-muted);
		font-size: var(--font-size-xs);
	}
}

.duration-input {
	min-width: 0;

	&::part(base) {
		min-height: 28px;
		height: 28px;
	}

	&::part(input) {
		padding: 0;
	}

	&::part(start), &::part(end) {
		margin: 0;
	}
}
`
