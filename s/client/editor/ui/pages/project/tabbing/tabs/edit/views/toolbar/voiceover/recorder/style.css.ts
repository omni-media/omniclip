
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
	background: #382528;
	color: #f2edf5;
	font: inherit;
	font-size: 0.75rem;
	white-space: nowrap;
	cursor: pointer;

	&:hover { background: #4b2e33; }
	:is(wa-icon, svg) { color: #ff929b; }
}

wa-popover {
	--max-width: min(25rem, calc(100vw - 2rem));

	&::part(body) {
		padding: 14px;
		border: 0;
		border-radius: 10px;
		background: #161616;
		box-shadow: 0 8px 24px #0005;
		color: #cfcfcf;
		font-family: Inter, ui-sans-serif, system-ui, sans-serif;
		text-shadow: none;
	}
}

h3 {
	margin: 0 0 0.8em;
	color: #cfcfcf;
	font-size: var(--font-size-xs);
	font-weight: 500;
}

.body {
	display: grid;
	gap: 0.6em;
	color: #cfcfcf;
	font-size: var(--font-size-xs);
}

p {
	margin: 0;
	color: #999;
	line-height: 1.5;
}

.error {color: #f2a5a5;}

wa-checkbox {
	&::part(checkbox) { align-items: center; }

	&::part(label) {
		font-size: var(--font-size-xs);
		line-height: 1;
	}
}

wa-select {
	--wa-form-control-background-color: #202020;
	--wa-form-control-border-color: transparent;
	--wa-form-control-border-color-hover: transparent;
	--wa-form-control-border-color-focus: #3a3a3a;
	--wa-form-control-border-radius: 7px;
	--wa-form-control-value-color: #d3d3d3;

	&::part(combobox) { min-height: 32px; }

	&::part(display-input) {
		font-family: inherit;
		font-size: var(--font-size-xs);
	}

	wa-icon { color: #858585; }
}

.footer {
	display: flex;
	justify-content: end;
	gap: 0.5em;
	margin-top: 0.65em;
}

wa-button::part(base) {
	border-radius: 7px;
	font-size: var(--font-size-xs);
}

.record {
	width: 100%;

	&::part(base) { width: 100%; }
}
`

