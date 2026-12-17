import {css} from "lit"

export default css`@layer view {

.editor-menu {
	font-size: var(--font-size-xs);
	text-shadow: none;

	&::part(menu) {
		min-width: 200px;
		padding: 5px;
		background: var(--viewer-panel, #1c1c1c);
		border: 1px solid #303030;
		border-radius: 11px;
		box-shadow: 0 8px 24px #0008;
	}

	small {
		display: block;
		padding: 6px 9px 9px;
		color: #eee;
		font-size: inherit;
		font-weight: 500;
	}

	wa-dropdown-item {
		min-height: 32px;
		padding: 5px 8px;
		border-radius: 6px;
		color: #ccc;
		font-size: var(--font-size-xs);

		&:hover, &:focus-visible {
			background: #292929;
		}
	}
}

@media (min-width: 1024px) {
	.button-group.history { display: none; }
}

:host {
	width: 100%;
	container-type: inline-size;
}

.toolbar {
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: 6px;
	padding: 6px 8px;
}

.toolbar-section {
	display: flex;
	align-items: center;
	gap: 6px;
	padding: 4px;
	background: var(--viewer-panel);
	border-radius: 9px;
	box-shadow: var(--viewer-shadow);
	pointer-events: auto;
}

@container (min-width: 960px) {
	.toolbar {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		justify-items: start;
	}

	.right { justify-self: end; }
}

@container (max-width: 899px) {
	.toolbar {
		flex-wrap: wrap;
		justify-content: center;
	}

	.right .zoom-slider { width: 5em; }
}

.button-group {
	display: flex;
	align-items: center;
	gap: 0.1em;
	padding: 0;
}

.tool-trigger {
	width: 38px;
	gap: 5px;
	background: #2a2a2a;
	color: #ddd;

	&:hover, &[aria-expanded="true"] {
		background: #383838;
	}
}

.tool-caret {
	color: #aaa;
	font-size: 8px;
}

.tool-picker {

	wa-dropdown-item[data-active] {
		background: #363636;
		color: #fff;
	}

	wa-icon[slot="icon"] {
		width: 14px;
		text-align: center;
	}

	kbd {
		min-width: 19px;
		padding: 0 5px;
		border-radius: 4px;
		background: #ffffff0d;
		color: #bbb;
		font: inherit;
		font-size: 11px;
		line-height: 18px;
		text-align: center;

		&:empty { display: none; }
	}
}

.transport-controls {
	align-items: center;
	gap: 0.2em;
}

button {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 1.8em;
	height: 24px;
	background: transparent;
	border: none;
	color: #b8b8b8;
	border-radius: 6px;
	cursor: pointer;
	transition: background 0.12s ease, color 0.12s ease;
}

button:hover {
	background: #2b2b2b;
	color: #e8e8e8;
}

button:disabled {
	opacity: 0.48;
	cursor: not-allowed;
	background: transparent;
}

button svg {
	width: 1.05em;
	height: 1.05em;
}

.transport-button {
	position: relative;
}

.transport-button.reverse svg {
	transform: scaleX(-1);
}

.transport-button span {
	position: absolute;
	inset-inline-end: -0.15em;
	inset-block-end: -0.15em;
	min-width: 1.8em;
	font-size: calc(var(--font-size-xs) - 3px);
	font-weight: 700;
	line-height: 1;
	color: #ddd;
	text-align: center;
	pointer-events: none;
}

.transport-button[data-active] {
	color: #f0f0f0;
	background: #303030;
}

.play-pause {
	width: 2.25em;
	color: #171719;
	background: #eeeef1;
}

.play-pause:hover {
	color: #111;
	background: white;
}

.timecode {
	display: flex;
	align-items: center;
	gap: 0.65em;
	font-family: Inter, ui-sans-serif, system-ui, sans-serif;
	font-variant-numeric: tabular-nums;
	font-size: var(--font-size-xs);
	white-space: nowrap;
	line-height: 24px;
	text-align: center;
	text-shadow: none;
}

.timecode-current {
	padding: 0 0.45em;
	border-radius: 6px;
	background: #2a2a2e;
	color: #cfcfcf;
}

.timecode-duration {
	color: #aaa;
}

.zoom-controls {
	display: flex;
	align-items: center;
	gap: 0.35em;
}

.zoom-button {
	width: 1.8em;
	height: 24px;
}

.zoom-slider {
	width: 8em;
	--track-size: 0.32em;
	--thumb-width: 0.85em;
	--thumb-height: 0.85em;
}

.zoom-slider::part(track) {
	background: #303030;
}

.zoom-slider::part(indicator) {
	background: #555d66;
}

.zoom-slider::part(thumb) {
	background: #b8b8b8;
	border: 1px solid #1b1b1b;
	box-shadow: none;
}

.zoom-readout {
	min-width: 3.6em;
	font-variant-numeric: tabular-nums;
	font-size: var(--font-size-xs);
	color: #a8a8a8;
	text-align: end;
}

@media (width < 1024px) {
	.toolbar {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 4px;
		padding: 4px;
	}

	.toolbar-section { padding: 5px; gap: 2px; }
	.center { grid-area: 1 / 1; justify-content: space-around; }
	.right { grid-area: 1 / 2; }
	.left { container-type: inline-size; grid-column: 1 / -1; gap: 6px; overflow-x: auto; scrollbar-width: none; }
	.left .button-group:last-child { margin-inline-start: auto; gap: 4px; }
	.toolbar button { min-width: 30px; height: 28px; }
	.zoom-controls { gap: 0; }
	.zoom-slider, .zoom-readout { display: none; }
	.timecode { gap: 4px; font-size: 11px; }
	@container (width < 355px) {
		.timecode-duration { display: none; }
	}

}

@media (width < 1024px) and (orientation: landscape) {
	@container (min-width: 440px) {
		.toolbar { grid-template-columns: minmax(0, 1fr) auto auto; }
		.left, .center, .right { grid-area: auto; }
	}

	@container (440px <= width < 565px) {
		.timecode-duration { display: none; }
	}

	@container (440px <= width < 505px) {
		.timecode { display: none; }
	}
}

}
`

