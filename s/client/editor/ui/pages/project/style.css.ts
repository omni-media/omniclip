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

.project-actions {
	display: none;
}

.spacer {
	width: 1px;
	height: 16px;
	margin: 0 5px;
	background: #303030;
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

.panel[data-active] {
	display: flex;
	flex-direction: column;
}

.panel[data-active="edit"] {
	display: grid;
	grid-template-rows: 1fr 1fr;
}

.viewport-panel {
	display: none;
}
.browser-panel {
	display: none;
}

.panel[data-active="edit"] .viewport-panel {
	display: flex;
}

.timeline-panel {
	grid-row: 2;
}

.tab-bar {
	height: 100%;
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

	.project-page > header .tab-bar {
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

	.export-panel {
		display: none;
	}
}

}`
