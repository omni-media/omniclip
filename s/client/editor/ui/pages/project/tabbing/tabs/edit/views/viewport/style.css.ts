import {css} from "lit"

export default css`@layer view {


:host {
	height: 100%;
}

.viewport {
	display: flex;
	height: 100%;
	flex-direction: column;
	justify-content: space-between;
	align-items: center;
	background: #131313;
	--viewer-panel: #1c1c1c;
	--viewer-shadow: 0 2px 8px #0004;
	overflow: hidden;
}

.viewer-header {
	text-shadow: none;
	display: flex;
	align-items: center;
	justify-content: space-between;
	width: 100%;
	min-height: 40px;
	padding: 6px 8px;
	color: #aaa;
	font-size: var(--font-size-xs);
}

.viewer-header-left,
.viewer-actions {
	display: flex;
	align-items: center;
}

.viewer-actions {
	gap: 8px;
	padding: 2px 3px 2px 10px;
	background: var(--viewer-panel);
	border-radius: 8px;
	box-shadow: var(--viewer-shadow);
}

.viewer-meta {
	color: #aaa;
	font-variant-numeric: tabular-nums;
}

.viewer-zoom-dropdown::part(menu) {
	padding: 10px;
	color: #eee;
	background: var(--viewer-panel);
	border: 1px solid #303034;
	border-radius: 11px;
	box-shadow: 0 8px 24px #0008;
	text-shadow: none;
}

.viewer-zoom-menu {
	display: grid;
	gap: 12px;
	width: min(250px, 72vw);
	font-size: var(--font-size-xs);
	font-variant-numeric: tabular-nums;
}

.viewer-zoom-menu-title {
	display: flex;
	justify-content: space-between;
	padding-inline: 3px;
	font-weight: 500;

	span { color: #bcbcc4; }
}

.viewer-zoom-slider {
	margin: 0 8px;
	--track-size: 3px;
	--thumb-width: 10px;
	--thumb-height: 10px;
}

.viewer-zoom-slider::part(slider) {
	padding-block: 0.15em;
}

.viewer-zoom-slider::part(track) {
	border-radius: 99px;
	background: #38383c;
}

.viewer-zoom-slider::part(indicator) {
	border-radius: 99px;
	background: #aaa;
}

.viewer-zoom-slider::part(thumb) {
	background: #c4c8cd;
	border: none;
	border-radius: 50%;
	box-shadow: none;
	transition: background 140ms ease;
}

.viewer-zoom-slider:hover::part(thumb) {
	background: #e0e3e7;
}

.viewer-zoom-presets {
	display: grid;
	grid-template-columns: repeat(5, minmax(0, 1fr));
	gap: 3px;

	wa-dropdown-item {
		justify-content: center;
		padding: 7px 0;
		border-radius: 6px;
		background: #27272b;
		color: #ccc;
		font-size: var(--font-size-xs);
		text-align: center;

		&:hover { background: #37373c; }
		&[data-active] {
			background: #eeeef1;
			color: #171719;
		}
	}
}

.viewer-zoom-trigger::part(base) {
	height: 28px;
	padding-inline: 10px;
	color: #ddd;
	background: var(--viewer-panel);
	box-shadow: var(--viewer-shadow);
	border: none;
	border-radius: 8px;
	font-variant-numeric: tabular-nums;
}

.viewer-zoom-trigger:hover::part(base) {
	color: #e0e0e0;
	background: #303030;
}

.viewer-zoom-trigger::part(label) {
	font-size: var(--font-size-xs);
	font-weight: 500;
}

.viewer-zoom-trigger::part(caret) {
	margin-inline-start: 0.1em;
}

.viewer-button {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 2em;
	height: 2em;
	color: #9a9a9a;
	background: transparent;
	border: none;
	border-radius: 6px;
	cursor: pointer;
}

.viewer-button:hover {
	color: #e0e0e0;
	background: #303030;
}

.viewer-button:disabled {
	opacity: 0.32;
	cursor: default;
	background: transparent;
}

.viewer-button svg {
	width: 1em;
	height: 1em;
}

.viewer-stage {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 100%;
	overflow: hidden;
}

.viewer-canvas {
	display: flex;
	height: 100%;
	align-items: center;
	justify-content: center;
	transform: scale(var(--viewer-zoom));
	transform-origin: center;
}

canvas {
	width: 100%;
	height: 100%;
	background: #000;
}
@media (width < 1024px) {
	.viewer-stage { flex: 1; min-height: 0; container-type: size; }
	.viewer-canvas { max-width: 100%; }
	canvas { width: auto; height: auto; max-width: 100cqw; max-height: 100cqh; }
	.viewer-button { width: 32px; height: 30px; }
	.viewer-header { padding: 3px 6px; }

}

@media (width < 1024px) and (orientation: landscape) {
	:host { container-type: inline-size; }
	@container (min-width: 440px) {
		.viewport { position: relative; }
		.viewer-header { position: absolute; z-index: 1; pointer-events: none; }
		.viewer-header > * { pointer-events: auto; }
		.viewer-meta { display: none; }
		.viewer-actions { padding: 2px; }
	}
}

}`
