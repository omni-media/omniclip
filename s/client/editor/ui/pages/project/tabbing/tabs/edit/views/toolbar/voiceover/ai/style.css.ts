import {css} from "lit"

export default css`

	:host {
		--accent: #302740;
		--accent-hover: #403253;
		--accent-icon: #c4a8ff;
	}

	wa-popover::part(body) {
		width: min(320px, calc(100vw - 2rem));
	}

	a { color: #b4c8ed; }
	.script-field { position: relative; }
	textarea {
		display: block;
		box-sizing: border-box;
		width: 100%;
		min-height: 96px;
		padding: 10px 10px 32px;
		resize: vertical;
		border: 1px solid transparent;
		border-radius: 7px;
		outline: none;
		background: #202020;
		color: #d3d3d3;
		font: inherit;
	}
	textarea:focus { border-color: #555; }
	textarea::placeholder { color: #858585; }
	.script-remaining {
		position: absolute;
		right: 14px;
		bottom: 8px;
		color: #858585;
		font-size: calc(var(--font-size-xs) - 1px);
		pointer-events: none;
	}
	.expression-trigger {
		position: absolute;
		bottom: 5px;
		left: 6px;
		display: grid;
		place-items: center;
		width: 24px;
		height: 24px;
		padding: 0;
		border: 0;
		border-radius: 4px;
		background: transparent;
		color: #929292;
		font-size: 14px;
		cursor: pointer;
	}
	.expression-trigger:hover { background: #303030; color: #ddd; }
	.expression-trigger:disabled { opacity: 0.5; cursor: default; }
	.expression-trigger:focus-visible { outline: 1px solid #999; }
	wa-tooltip {
		--wa-tooltip-background-color: #0f0f0f;
		--wa-tooltip-content-color: #cfcfcf;
		--wa-tooltip-border-width: 0;
		--wa-tooltip-border-radius: var(--sl-tooltip-border-radius, 0.25rem);
		--wa-tooltip-font-size: var(--font-size-xs, 0.75rem);
		--wa-tooltip-line-height: var(--sl-tooltip-line-height, 1.4);
		font-family: var(--sl-tooltip-font-family, sans-serif);
		font-weight: var(--sl-tooltip-font-weight, 400);
	}
	wa-tooltip::part(body) { padding: var(--sl-tooltip-padding, 0.25rem 0.5rem); }
	.expressions::part(menu) {
		padding: 0.35em;
		border-color: #383838;
		border-radius: 0.45em;
		background: #202020;
		box-shadow: 0 0.6em 1.8em #000a;
	}
	.expressions small {
		display: block;
		padding: 0.25em 0.65em;
		color: #8f8f8f;
		font-size: calc(var(--font-size-xs) - 1px);
	}
	.expressions wa-dropdown-item {
		padding: 0.45em 0.65em;
		font-size: var(--font-size-xs);
		text-transform: capitalize;
	}
	.expressions wa-divider {
		--color: #343434;
		--spacing: 0.25em;
	}
	.controls {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 44%;
		gap: 6px;
	}

	.filled-slider wa-slider { --track-size: 30px; }
	.filled-slider:has([disabled]) { opacity: 0.5; }

	.voice::part(listbox) {
		width: max-content;
		min-width: 100%;
		max-width: calc(100vw - 20px);
	}
`
