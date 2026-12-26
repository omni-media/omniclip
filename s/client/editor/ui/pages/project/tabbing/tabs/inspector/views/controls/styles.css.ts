import {css} from "lit"

export const controlsStyles = css`

wa-option {
	padding: 6px 10px 6px 3px;
	line-height: 16px;
}

.controls-group {
	padding: 1em 0.5em;
	border-bottom: 1px solid var(--inspector-divider);
}

.heading {
	margin: 0 0 0.9em;
	color: var(--inspector-text);
	font-size: var(--font-size-xs);
	font-weight: 600;
}


wa-select,
wa-input,
wa-number-input {
	--wa-form-control-background-color: var(--inspector-control);
	--wa-form-control-border-color: transparent;
	--wa-form-control-border-color-hover: transparent;
	--wa-form-control-border-color-focus: var(--prime);
	--wa-form-control-border-radius: 7px;
	--wa-form-control-value-color: var(--inspector-text);
	--wa-form-control-label-color: var(--inspector-muted);
	--wa-form-control-placeholder-color: #777;
}

wa-select::part(base),
wa-input::part(base),
wa-number-input::part(base) {
	min-height: 2.15em;
	font-size: var(--font-size-xs);
}

wa-select::part(display-input),
wa-input::part(input),
wa-number-input::part(input) {
	font-size: var(--font-size-xs);
}

wa-slider {
	--track-size: 3px;
	--thumb-width: 11px;
	--thumb-height: 11px;
}

wa-slider::part(track) {
	background: #252525;
}

wa-slider::part(indicator) {
	background: #3b3b3b;
}

wa-slider::part(thumb) {
	border: 0;
	background: #747474;
	box-shadow: none;
}


wa-details {
	--spacing: 0.85em;
	--wa-panel-border-radius: 0;
}

wa-details::part(base) {
	border: 0;
	border-radius: 0px;
	background: var(--inspector-surface);
	overflow: hidden;
}

wa-details::part(header) {
	min-height: 2.7em;
	padding: 0 0.85em;
	border-bottom: 0;
	background: var(--inspector-surface);
	color: var(--inspector-text);
}

wa-details::part(summary) {
	color: var(--inspector-text);
	font-size: var(--font-size-xs);
	font-weight: 600;
}

wa-details[open]::part(header) {
	background: var(--inspector-hover);
}

wa-details::part(icon) {
	
	font-size: var(--font-size-xs);
	color: var(--inspector-muted);
}

wa-details::part(content) {
	background: var(--inspector-surface);
	color: var(--inspector-text);
	font-size: var(--font-size-xs);
}

.visual-properties {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: 8px;
	padding: 8px;
	--inspector-control: #242424;
}

.speed-controls {
	display: grid;
	gap: 6px;
	color: var(--inspector-muted);
	font-size: var(--font-size-xs);
}

.speed-pitch {
	display: flex;
	align-items: center;
	justify-content: space-between;
	min-height: 28px;
}

.visual-properties > wa-details,
.caption-style-controls > wa-details,
.advanced-panel,
.animations-panel {
	--spacing: 8px;

	[slot="summary"] {
		display: flex;
		align-items: center;
		gap: 7px;
	}

	[slot="summary"] > :is(wa-icon, svg) {
		width: 1em;
		height: 1em;
		color: var(--inspector-muted);
	}

	&::part(base) {
		border-radius: 9px;
	}

	&::part(header) {
		padding: 0 10px;
		min-height: 36px;
		background: var(--inspector-surface);
		font-size: var(--font-size-xs);
	}

	&::part(header):hover {
		background: var(--inspector-control);
	}

	&::part(content) {
		padding: 4px 8px 8px;
		font-size: inherit;
	}
}

.ai-section, .filter-section, .tag-fields {
	wa-select, wa-number-input {
		min-width: 0;
		--wa-focus-ring-width: 1px;
		--wa-color-focus: #777;
	}

	wa-select::part(combobox), wa-number-input::part(base) {
		padding-inline: 8px;
		height: 28px;
		min-height: 28px;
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
}

.action-row {
	display: flex;
	gap: 0.5em;
}
`

export const aiControlStyles = css`
.ai-section, .advanced-fields {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: 8px;
}

.ai-section {
	container-type: inline-size;

	.field-grid {
		display: grid;
		grid-template-columns: 90px minmax(0, 1fr);
		@container (max-width: 220px) { grid-template-columns: minmax(0, 1fr); }
		align-items: center;
		gap: 6px;
	}

	.advanced-panel {
		--inspector-surface: #1e1e1e;
		--inspector-control: #292929;
	}

	wa-button {
		flex: 1;
	}

	wa-button::part(base) {
		height: 30px;
		min-height: 30px;
		border: none;
		border-radius: 7px;
		background: #342940;
		color: #eddefd;
		font-size: var(--font-size-xs);
	}

	wa-button:not([disabled]):hover::part(base) { background: #463556; }
}

.ai-description,
.muted {
	margin: 0;
	color: var(--inspector-muted);
	font-size: var(--font-size-xs);
}

.field-label {
	color: var(--inspector-muted);
	font-size: var(--font-size-xs);
}

.icon-button {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 30px;
	color: var(--inspector-text);
	background: var(--inspector-control);
	border: 0;
	border-radius: 7px;
	cursor: pointer;
}

.icon-button:disabled {
	opacity: 0.5;
	cursor: not-allowed;
}

.status {
	min-height: 1.1em;
	color: var(--inspector-muted);
	font-size: var(--font-size-xs);
}

.status[data-error] {
	color: #ff8f8f;
}
`
