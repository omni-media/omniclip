
import {css} from "lit"

export default css`
	:host {
		display: inline-flex;
	}
	.trigger {
		display: inline-flex;
		align-items: center;
		gap: 0.4em;
		height: 1.375rem;
		padding: 0 0.45rem;
		border: 0;
		border-radius: 0.3rem;
		background: #302740;
		color: #f2edf5;
		font: inherit;
		font-size: 0.75rem;
		white-space: nowrap;
		cursor: pointer;
	}
	.trigger:hover {
		background: #403253;
	}
	.trigger :is(wa-icon, svg) {
		color: #c4a8ff;
	}
	wa-popover {
		--max-width: min(25rem, calc(100vw - 2rem));
	}
	wa-popover::part(body) {
		width: min(320px, calc(100vw - 2rem));
		padding: 14px;
		border: 0;
		border-radius: 10px;
		background: #161616;
		box-shadow: 0 8px 24px #0005;
		color: #cfcfcf;
		font-family: Inter, ui-sans-serif, system-ui, sans-serif;
		font-size: var(--font-size-xs);
		text-shadow: none;
	}
	h3 {
		margin: 0 0 0.8em;
		font-size: inherit;
		font-weight: 500;
	}
	.body {
		display: grid;
		gap: 0.6em;
	}
	p {
		margin: 0;
		color: #999;
		line-height: 1.5;
	}
	a { color: #b4c8ed; }
	.error { color: #f2a5a5; }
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
		display: flex;
		gap: 0.5em;
	}
	.voice { flex: 1; min-width: 0; }
	.rate {
		box-sizing: border-box;
		display: flex;
		flex: 0 1 148px;
		align-items: center;
		gap: 5px;
		min-width: 0;
		padding: 0 8px;
		border-radius: 7px;
		background: #202020;
		color: #999;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}
	.rate wa-slider {
		flex: 1;
		min-width: 30px;
		--track-size: 0.25em;
		--thumb-width: 0.8em;
		--thumb-height: 0.8em;
	}
	.rate wa-slider::part(label) {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	.rate wa-slider::part(slider) { margin-block-start: 0; }
	.rate wa-slider::part(track) { background: #4a4a4a; }
	.rate wa-slider::part(indicator) { background: #929292; }
	.rate wa-slider::part(thumb) { background: #ddd; }
	.rate span:last-child { color: #d3d3d3; }
	wa-select {
		--wa-form-control-background-color: #202020;
		--wa-form-control-border-color: transparent;
		--wa-form-control-border-color-hover: transparent;
		--wa-form-control-border-color-focus: #3a3a3a;
		--wa-form-control-border-radius: 7px;
		--wa-form-control-value-color: #d3d3d3;
	}
	wa-select::part(combobox) { min-height: 32px; }
	.voice::part(listbox) {
		width: max-content;
		min-width: 100%;
		max-width: calc(100vw - 20px);
	}
	wa-select::part(display-input) {
		font-family: inherit;
		font-size: var(--font-size-xs);
	}
	wa-button::part(base) {
		border-radius: 7px;
		font-size: var(--font-size-xs);
	}
	.generate, .generate::part(base) { width: 100%; }
	.footer {
		display: flex;
		justify-content: end;
		gap: 0.5em;
	}
`

