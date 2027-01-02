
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

.choice-select { width: 100%; min-width: 0; }
wa-option[disabled] { opacity: 0.5; }

.applied-list {
	display: grid;
	gap: 4px;
}

.applied-row {
	display: grid;
	grid-template-columns: minmax(0, 1fr) 80px 28px;
	gap: 6px;
	align-items: center;
	padding: 4px 4px 4px 8px;
	border-radius: 7px;
	background: var(--inspector-control);

	[slot="end"] {
		color: var(--inspector-muted);
		font-size: var(--font-size-xs);
	}
}

.applied-name {
	min-width: 0;
	font-size: var(--font-size-xs);
	color: var(--inspector-text);
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.remove-button {
	display: grid;
	place-items: center;
	width: 28px;
	height: 28px;
	padding: 0;
	border: 0;
	border-radius: 6px;
	background: transparent;
	color: var(--inspector-muted);
	cursor: pointer;

	&:hover { background: #ffffff12; color: var(--inspector-text); }
	&:focus-visible { outline: 2px solid var(--prime); outline-offset: -2px; }
	wa-icon { font-size: 0.85em; }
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
