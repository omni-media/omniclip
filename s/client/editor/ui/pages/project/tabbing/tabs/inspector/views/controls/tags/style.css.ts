
import {css} from "lit"

export default css`
[slot="summary"] > wa-icon {
	transform: translateY(1px);
}

.tag-fields {
	display: grid;
	gap: 6px;
}

.assigned {
	display: flex;
	flex-wrap: wrap;
	gap: 0.4em;
	padding: 0;
	margin: 0;
	list-style: none;

	&:not(:has(li)) {
		display: none;
	}
}

.chip {
	position: relative;
	border-radius: 5px;
	cursor: grab;

	&[data-drop="before"]::before,
	&[data-drop="after"]::after {
		content: "";
		position: absolute;
		top: 0;
		bottom: 0;
		width: 2px;
		border-radius: 1px;
		background: var(--prime);
		pointer-events: none;
	}

	&[data-drop="before"]::before {
		left: -4px;
	}

	&[data-drop="after"]::after {
		right: -4px;
	}

	&[data-dragging] {
		opacity: 0.5;
	}
}

wa-tag {
	height: 26px;
	gap: 5px;
	padding: 0 4px 0 8px;
	border: 0;
	border-radius: 6px;
	background: var(--inspector-control);
	color: var(--inspector-text);
	font-size: var(--font-size-xs);
	line-height: 1.2;

	&::part(content) {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		font-size: inherit;
	}

	&::part(remove-button__base) {
		width: 18px;
		height: 18px;
		min-height: 0;
		padding: 0;
		border-radius: 4px;
		color: var(--inspector-muted);
		font-size: 11px;
	}

	&::part(remove-button__base):hover {
		background: #393939;
		color: var(--inspector-text);
	}
}

.swatch {
	display: inline-block;
	width: 0.6em;
	height: 0.6em;
	border-radius: 50%;
	flex: none;
}

.error {
	color: #ff8f8f;
}

.sr-only {
	position: absolute;
	width: 1px;
	height: 1px;
	overflow: hidden;
	clip-path: inset(50%);
}
`

