import {css} from "lit"

export default css`

.panel {
	display: flex;
	flex-direction: column;
	gap: 0.6em;
	width: 100%;
}

.create-styles {
	display: flex;
	gap: 0.5em;
}

.disabled {
	opacity: 0.5;
	pointer-events: none;

	.info {
		padding: 1em;
		color: var(--inspector-muted);
		font-style: italic;
		text-align: center;
	}
}

.text-style-controls {
	padding-bottom: 0;
}

.content-field {
	display: grid;
	gap: 8px;
	padding: 10px 8px 8px;
	background: var(--inspector-surface);
	border-radius: 9px;

	label {
		display: flex;
		align-items: center;
		gap: 7px;
		font-weight: 600;
		opacity: 1;
	}

	wa-icon { color: var(--inspector-muted); }
}

.text-input {
	box-sizing: border-box;
	width: 100%;
	min-height: 56px;
	padding: 0.7em 0.8em;
	resize: vertical;
	background: var(--inspector-control);
	border: 1px solid transparent;
	border-radius: 8px;
	color: var(--inspector-text);
	font: inherit;
	font-size: var(--font-size-xs);
	line-height: 1.45;
}

.text-input:focus {
	border-color: var(--prime);
	outline: none;
}

.text-fields {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: 6px;
	font-size: var(--font-size-xs);
	container-type: inline-size;

	fieldset {
		display: grid;
		gap: 6px;
		min-width: 0;
		border: none;
		padding: 0;
		margin: 0;

		&:disabled { opacity: 0.5; }
	}

	label {
		display: grid;
		align-items: center;
		grid-template-columns: 38% minmax(0, 1fr);
		gap: 6px;
		min-height: 28px;
		color: #bbb;
	}

	@container (max-width: 195px) {
		label:not(:has(wa-switch)) {
			grid-template-columns: minmax(0, 1fr);
			gap: 3px;
		}
	}

	wa-switch { justify-self: end; }

	input, wa-select::part(combobox), .color-field {
		box-sizing: border-box;
		min-width: 0;
		min-height: 28px;
		height: 28px;
		padding-inline: 8px;
		background: var(--inspector-control);
		border: 1px solid transparent;
		border-radius: 6px;
		color: var(--inspector-text);
		font: inherit;
		font-variant-numeric: tabular-nums;
	}

	input:focus {
		border-color: var(--prime);
		outline: none;
	}

	wa-select {
		min-width: 0;
		--wa-focus-ring-width: 1px;
		--wa-color-focus: #777;
	}

	wa-select::part(listbox) {
		padding: 4px;
		background: #202020;
		border: 1px solid #343434;
		border-radius: 9px;
	}

	wa-option {
		--wa-form-control-activated-color: #373737;
		border-radius: 5px;
		font-size: var(--font-size-xs);
	}

	.color-field {
		display: flex;
		align-items: center;
		gap: 8px;
		padding-inline: 4px;
		text-transform: uppercase;
		font-size: 11px;
	}

	wa-color-picker::part(trigger) {
		width: 22px;
		height: 20px;
		border: 1px solid #ffffff26;
		border-radius: 4px;
	}
}

.content-field label {
	font-size: var(--font-size-xs);
}

button {
	background: var(--inspector-control);
	color: var(--inspector-text);
	border: 1px solid transparent;
	padding: 0.4em 0.55em;
	border-radius: 7px;
	font-size: var(--font-size-xs);
}

button {
	cursor: pointer;
	transition: 0.15s;
}

button:hover {
	background: var(--inspector-hover);
}

.flex {
	display: flex;
	align-items: center;
	gap: 0.3em;
}
`
