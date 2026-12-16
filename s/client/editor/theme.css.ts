
import {css} from "lit"

export default css`@layer theme, view; @layer theme {

/* Shared control styles */

:host {
	--wa-font-family-body: Inter, ui-sans-serif, system-ui, sans-serif;
	font-family: var(--wa-font-family-body);
	font-size: var(--font-size-xs);
	color: #dedee1;
	-webkit-font-smoothing: antialiased;
}

wa-select, wa-input {
	--wa-form-control-background-color: #272729;
	--wa-form-control-border-color: transparent;
	--wa-form-control-border-radius: 6px;
	--wa-form-control-height: 30px;
}

wa-select {
	--wa-focus-ring-width: 1px;
	--wa-focus-ring-offset: 0;
	--wa-color-focus: #77777e;
}

wa-select::part(listbox) {
	padding: 4px;
	background: #202022;
	border: 1px solid #343438;
	border-radius: 9px;
	box-shadow: 0 8px 24px #0006;
}

wa-option {
	--wa-form-control-activated-color: #37373b;
	--wa-color-neutral-fill-normal: #2c2c30;
	--current-text-color: #fafafa;
	border-radius: 6px;
	padding: 6px 10px 6px 3px;
	line-height: 16px;
	color: #dedee1;
}

wa-option::part(checked-icon) {
	font-size: 10px;
}

wa-select::part(combobox), wa-input::part(base) {
	min-height: 30px;
	padding-inline: 10px;
}

wa-select::part(display-input), wa-input::part(input),
wa-input::part(form-control-label), wa-switch::part(label), wa-option {
	font: inherit;
	font-size: var(--font-size-xs);
}

wa-button::part(base) {
	height: 30px;
	min-height: 30px;
	padding-inline: 12px;
	border: 0;
	border-radius: 7px;
	background: #2c2c2f;
	color: #e3e3e6;
	font: 500 var(--font-size-xs) var(--wa-font-family-body);
	transition: background 120ms ease;
}

wa-button:not([disabled])::part(base):hover {
	background: #39393d;
}

wa-button.primary::part(base) {
	background: #eeeef1;
	color: #161619;
	font-weight: 600;
}

wa-button.primary::part(base):hover {
	background: white;
}

/* Shared control styles end */

wa-button::part(caret),
wa-details::part(icon),
wa-select::part(expand-icon) {
	scale: 0.75;
	opacity: 0.6;
}

wa-select::part(expand-icon) {
	color: var(--inspector-muted, #9d9d9d);
	font-size: var(--font-size-xs);
}

* {
	padding: 0;
	margin: 0;
	box-sizing: border-box;
	scrollbar-width: thin;
	scrollbar-color: #282828 transparent;
}

:host {
	--bg: var(--omni-bg, black);
	--wa-color-focus: #777;
	--wa-color-surface-default: #181818;
	--wa-color-surface-raised: #1f1f1f;
	--wa-color-surface-lowered: #101010;
	--wa-color-surface-border: #303030;
	--wa-color-text-normal: #ddd;
	--wa-color-text-quiet: #8f8f8f;
	--wa-color-neutral-fill-loud: #3a3a3a;
	--wa-color-neutral-fill-normal: #303030;
	--wa-color-neutral-fill-quiet: #252525;
	--wa-color-neutral-border-loud: #555;
	--wa-color-neutral-border-normal: #3f3f3f;
	--wa-color-neutral-border-quiet: #303030;
	--wa-color-neutral-on-loud: #f0f0f0;
	--wa-color-neutral-on-normal: #e0e0e0;
	--wa-color-neutral-on-quiet: #cfcfcf;
	--wa-color-brand-fill-loud: #3a3a3a;
	--wa-color-brand-fill-normal: #2f2f2f;
	--wa-color-brand-fill-quiet: #262626;
	--wa-color-brand-border-loud: #5a5a5a;
	--wa-color-brand-border-normal: #444;
	--wa-color-brand-border-quiet: #333;
	--wa-color-brand-on-loud: #f0f0f0;
	--wa-color-brand-on-normal: #e0e0e0;
	--wa-color-brand-on-quiet: #d0d0d0;
	--wa-form-control-background-color: #232323;
	--wa-form-control-border-color: #333;
	--wa-form-control-border-radius: 3px;
	--wa-form-control-activated-color: #575757;
	--wa-form-control-value-color: #e0e0e0;
	--wa-form-control-placeholder-color: #8a8a8a;
}

::-webkit-scrollbar { width: 3px; height: 3px; }
::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #282828; border-radius: 1em; }
::-webkit-scrollbar-thumb:hover { background: #333; }

a {
	color: var(--link);
	text-decoration: none;

	&:visited {
		color: color-mix(in srgb, purple, var(--link) 70%);
	}

	&:hover {
		color: color-mix(in srgb, white, var(--link) 90%);
		text-decoration: underline;
	}

	&:active {
		color: color-mix(in srgb, white, var(--link) 50%);
	}
}

[theme="topper"] {
	display: flex;
	align-items: center;
	height: 2em;
	width: 100%;
	background: #fff1;
	padding: 0.2em 0.5em 0.2em 3em;
}

[theme="paddy"] {
	flex: 1 1 0;
	overflow: auto;

	display: flex;
	flex-direction: column;
	justify-content: start;
	align-items: center;

	gap: 0.5em;
	padding: 1em;

	&::before, &::after {
		content: "";
		display: block;
		flex: 1 1 0;
	}
}

}`

