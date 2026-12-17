import {css} from "lit"

export default css`@layer view {

:host {
	display: flex;
	flex-direction: column;
	flex: 1;
	overflow: hidden;
}

.project-page {
	display: flex;
	flex-direction: column;
	height: 100%;
}

.project-page > header {
	display: flex;
	align-items: center;
	min-height: 36px;
	background: #0f0f0f;
	border-bottom: 0;
	padding-left: 76px;
}

.compact-title, .project-actions {
	display: none;
}

.spacer {
	width: 1px;
	height: 16px;
	margin: 0 5px;
	background: #303030;
}

.tour-trigger {
	display: grid;
	place-items: center;
	width: 32px;
	height: 32px;
	border: none;
	border-radius: 9px;
	background: #141414;
	color: #bbb;
	font-size: 15px;
	cursor: pointer;

	&:hover { background: #282828; color: white; }
}

@media (width < 380px) {
	.right .assistant-label { display: none; }
	.right .assistant-mark { margin: 0; }
}

.editor-actions {
	display: flex;
	align-items: center;
	gap: 3px;
}

.right {
	display: flex;
	flex: 1;
	justify-content: end;
	align-items: center;
	gap: 0.2em;

	.assistant, .settings, .shortcuts, .export {

		&::part(base) {
			height: 2em;
			padding: 0 0.65em;
			color: #aaa;
			background: transparent;
			border: none;
			border-radius: 0.18em;
			font-size: var(--font-size-xs);
		}

		&:hover::part(base) {
			color: #e8e8e8;
		}

		&::part(label),
		&::part(start) {
			line-height: 1;
		}

		wa-icon {
			margin-right: 0.35em;
			font-size: 0.95em;
		}

	}

	.export::part(base) {
		padding: 0 0.45em;
		border-radius: 0.5em;
		color: #171719;
		background: #eeeef1;
		font-weight: 600;
		transition: background 120ms ease;
	}

	.assistant::part(base) {
		font-weight: 600;
	}

	.assistant-label,
	.assistant-mark {
		color: #89b6ff;
		background: linear-gradient(110deg, #65c5ff, #9182ff);
		background-clip: text;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		transition: filter 160ms ease;
	}

	.assistant:hover .assistant-label,
	.assistant:hover .assistant-mark {
		filter: brightness(1.25);
	}

	.export:hover::part(base) {
		color: #171719;
		background: white;
	}

	.export:active::part(base) {
		background: #ddd;
	}

	.assistant:focus-visible::part(base),
	.export:focus-visible::part(base) {
		outline: 2px solid #b8d8ff;
		outline-offset: 2px;
	}

	.assistant-mark {
		margin-right: 0.35em;
		font-size: 1.1em;
		line-height: 1;
	}
}


/*
 * DEFAULT: COMPACT MODE (Mobile-First)
 */

.layout-grid {
	display: grid;
	flex: 1;
	min-height: 0;
}

wa-split-panel {
	display: contents;
}

wa-split-panel::part(divider) {
	display: none;
}

.panel {
	display: none;
	height: 100%;
	width: 100%;
	overflow: auto;
	background: #0f0f0f;
}

@media (width < 1024px) {
	.project-page {
		background: #050505;
		padding: 4px 6px max(5px, env(safe-area-inset-bottom));
		gap: 5px;
	}

	.project-page > header {
		padding-left: 52px;
		background: transparent;
	}

	.right {
		gap: 5px;
		wa-button::part(base) { font-size: var(--font-size-xs); }

		.settings span, .shortcuts span { display: none; }
		.settings wa-icon, .shortcuts wa-icon { margin: 0; font-size: 15px; }
		.settings::part(base), .shortcuts::part(base) { width: 36px; height: 36px; }
		.export::part(base), .assistant::part(base) { height: 32px; border-radius: 8px; padding-inline: 10px; }
		.assistant::part(base) { background: linear-gradient(110deg, #142033, #211b32); }
	}

	.layout-grid {
		grid-template-columns: minmax(0, 1fr);
		grid-template-rows: minmax(0, 1.15fr) minmax(0, 1fr) auto;
		gap: 5px;
	}

	.panel {
		min-width: 0;
		min-height: 0;
		border-radius: 10px;
	}

	.viewport-panel, .panel[data-active] {
		display: flex;
		flex-direction: column;
		grid-area: 2 / 1;
	}

	.viewport-panel { grid-area: 1 / 1; overflow: hidden; }
	.audio-panel { padding: 6px; }
	.tab-bar { grid-area: 3 / 1; }
}

@media (480px <= width < 1024px) {
	.compact-title {
		display: block;
		max-width: 38vw;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: var(--font-size-xs);
	}
}

@media (width < 1024px) and (orientation: landscape) {
	.layout-grid {
		grid-template-columns: minmax(0, 1.15fr) minmax(280px, 1fr) 64px;
		grid-template-rows: minmax(0, 1fr);
	}

	.layout-grid:has(.timeline-panel[data-active]) {
		grid-template-rows: minmax(0, 1fr) max(130px, 42%);

		.viewport-panel { grid-column: 1 / 3; }
		.timeline-panel { grid-area: 2 / 1 / 3 / 3; }
		.tab-bar { grid-row: 1 / 3; }
	}

	.panel[data-active] { grid-area: 1 / 2; }
	.tab-bar { grid-area: 1 / 3; min-height: 0; }
}

/*
 * BIG MODE: Activated on larger screens
 */
@media (min-width: 1024px) {
	.project-page {
		--panel-gap: 7px;
		background: #050505;
	}

	.project-page > header {
		min-height: 41px;
		padding: var(--panel-gap) var(--panel-gap) 0 145px;
		gap: var(--panel-gap);
		background: transparent;
	}

	.tab-bar {
		display: none;
	}

	.project-actions, .editor-actions, .right .assistant::part(base) {
		display: flex;
		align-items: center;
		height: 34px;
		padding: 4px;
		background: #141414;
		border-radius: 9px;
	}

	.project-actions {
		min-width: 0;
		gap: 2px;

		button {
			display: grid;
			place-items: center;
			width: 27px;
			height: 26px;
			border: none;
			border-radius: 5px;
			background: transparent;
			color: #ccc;
			cursor: pointer;

			&:disabled {
				opacity: 0.32;
				cursor: default;
			}

			&:enabled:hover {
				background: #282828;
			}
		}

		svg {
			width: 16px;
			height: 16px;
		}
	}

	.project-title {
		margin-inline: 8px;
		max-width: 26vw;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: var(--font-size-xs);
		font-weight: 500;
		color: #ddd;
	}

	.right {
		gap: var(--panel-gap);

		.assistant::part(base) {
			padding-inline: 11px;
			background: linear-gradient(110deg, #142033, #211b32);
			border: 1px solid #383653;
			transition: border-color 120ms ease, filter 120ms ease;
		}

		.assistant:hover::part(base) {
			border-color: #595881;
			filter: brightness(1.15);
		}

		.settings::part(base), .shortcuts::part(base), .export::part(base) {
			height: 26px;
			border-radius: 6px;
			padding-inline: 9px;
		}

		.settings:hover::part(base), .shortcuts:hover::part(base) {
			background: #242424;
		}
	}

	.layout-grid {
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		padding: var(--panel-gap);
		overflow: hidden;
		height: 100%;
		width: 100%;
	}

	wa-split-panel {
		overflow: auto;
		--divider-width: var(--panel-gap);
		--divider-hit-area: var(--panel-gap);
		--min: 200px;
		--max: calc(100% - 200px);
		height: 100%;
		width: 100%;
		display: grid;
	}

	wa-split-panel::part(divider) {
		display: flex;
		background: transparent;
	}

	.panel {
		display: flex;
		flex-direction: column;
		overflow: auto;
		position: relative;
		border-radius: 11px;
	}

	.inspector-panel, .outliner-panel {
		scrollbar-width: thin;
		scrollbar-color: #39393e transparent;
	}

	.audio-panel {
		padding: 8px;
	}

	.timeline-panel {
		grid-row: auto;
	}


}

}`
