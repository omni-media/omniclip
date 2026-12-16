
import {css} from "lit"

export default css`@layer view {

:host {
	display: flex;
	flex-direction: column;
	min-height: 0;
	height: 100%;
	background: #0f0f0f;
	color: #cfcfcf;
}

.browser {
	display: flex;
	flex-direction: column;
	min-height: 0;
	height: 100%;
	container-type: inline-size;
}

.browser-header {
	flex: none;
}

.browser-tabs {
	display: flex;
	height: 32px;
	gap: 0.15em;
	margin: 0.2em 0.75em;
	padding: 0.2em;
	border-radius: 7px;
	background: #191919;
}

.browser-tab {
	display: flex;
	flex: 1;
	align-items: center;
	justify-content: center;
	gap: 0.45em;
	padding: 0 0.7em;
	color: #aaa;
	background: transparent;
	border: 0;
	border-radius: 5px;
	font-size: var(--font-size-xs);
	cursor: pointer;
	transition: background 0.12s ease, color 0.12s ease;
}

.browser-tab svg {
	width: 1em;
	height: 1em;
}

.browser-tab span {
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.browser-tab:hover {
	color: #e8e8e8;
	background: #222;
}

.browser-tab[data-active] {
	color: #e8e8e8;
	background: #2a2a2a;
}

.browser-body {
	display: flex;
	flex-direction: column;
	gap: 0.7em;
	min-height: 0;
	flex: 1;
	padding: 0.75em;
	padding-inline-end: 0;
	overflow: auto;
	scrollbar-gutter: stable;
	scrollbar-width: auto;
	scrollbar-color: auto;
	background: #0f0f0f;

	&::-webkit-scrollbar {
		width: 0.75em;
	}

	&::-webkit-scrollbar-track {
		margin-block: 0.75em;
	}

	&::-webkit-scrollbar-thumb {
		border-inline: 3px solid transparent;
		background-clip: padding-box;
	}

	> * {
		width: calc(100cqw - 1.5em);
		max-width: 100%;
	}
}

.browser-body > .search-bar {
	flex-shrink: 0;
}

.browser-controls {
	display: flex;
	align-items: center;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: 6px;
	font-size: var(--font-size-xs);
	color: #aaa;
}

.media-bin {
	display: flex;
	flex: 1 0 auto;
	flex-direction: column;
	gap: 0.65em;
	--media-control-background: #202020;
	--quay-surface: #161616;
	--quay-tooltip-background: #0f0f0f;
	--quay-surface-hover: #222;
	--quay-surface-selected: #202020;
	--quay-border: transparent;
	--quay-text: #cfcfcf;
	--quay-muted: #858585;
	--quay-accent: #777;
	--quay-radius: 7px;
	--sl-font-size-small: var(--font-size-xs);
}

.media-bin wa-details {
	&::part(details) {
		border: 0;
		border-radius: 8px;
		background: var(--quay-surface);
	}

	&::part(header) {
		min-height: 34px;
		padding: 0 0.75em;
		color: var(--quay-text);
		font-size: var(--font-size-xs);
	}

	&::part(icon) {
		
		color: var(--quay-muted);
	}

	&::part(content) {
		padding: 0.5em;
	}

	&[data-drop-target]::part(details) {
		outline: 1px solid var(--quay-accent);
		outline-offset: -1px;
	}

}

.media-toolbar {
	display: grid;
	grid-template-columns: minmax(0, 1fr) auto auto;
	align-items: center;
	gap: 0.4em;
	--sl-input-height-small: 32px;

	.media-search {
		min-width: 0;
		height: var(--sl-input-height-small);
		background: var(--media-control-background);
	}
}

.media-tooltip {
	--sl-tooltip-arrow-size: 0;
	--sl-tooltip-background-color: var(--quay-tooltip-background);
	--sl-tooltip-color: var(--quay-text);
}

quay-dropzone {
	display: block;
	isolation: isolate;
	height: 5em;
	border-radius: 7px;
	background: var(--quay-surface);
}

.media-toolbar quay-searchbar,
.media-toolbar quay-filter,
.media-toolbar quay-sort {
	--quay-text: #d0d0d0;
	--sl-input-background-color: var(--media-control-background);
	--sl-input-color: #d0d0d0;
	--sl-input-placeholder-color: #777;
	--sl-color-neutral-0: var(--media-control-background);
	--sl-color-neutral-50: #222;
	--sl-input-border-radius-small: 7px;
	--sl-input-border-radius-medium: 7px;
}

.folder-toolbar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 0.5em;
	padding: 0.5em;

	> :first-child { min-width: 0; }

	.new-folder {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border: 0;
		background: transparent;
		color: var(--quay-muted);
		cursor: pointer;
	}

	.new-folder:hover { color: var(--quay-text); }

}

.media-empty {
	padding: 0.75em 0.5em 1.25em;
	color: var(--quay-muted);
	text-align: center;
	font-size: 0.85em;
}

.media-empty-icon {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 0.6em;

	svg {
		width: 28px;
		height: 28px;
		opacity: 0.6;
	}
}

quay-browser {
	min-height: 0;
	overflow: auto;
	border: 0;
	background: transparent;

	&::part(item):is(:hover, :focus-within) {
		--media-label: #ddd;
		--media-outline: #ffffff38;
	}

	&::part(label) {
		pointer-events: auto;
		color: var(--media-label, var(--quay-muted));
		transition: color 120ms ease;
	}

	&::part(thumbnail) {
		outline: 1px solid var(--media-outline, transparent);
		outline-offset: -1px;
		transition: outline-color 120ms ease;
		border-radius: 6px;
		background: var(--media-control-background);
	}
}

.duration-control {
	display: flex;
	align-items: center;
	gap: 4px;
	padding: 0 8px;
	height: 28px;
	border-radius: 6px;
	background: #1c1c1c;

	&:focus-within { outline: 1px solid #494949; }

	input {
		width: 6ch;
		background: transparent;
		border: none;
		outline: none;
		color: #eee;
		font: inherit;
		text-align: right;
		appearance: textfield;

		&::-webkit-inner-spin-button { appearance: none; }
	}
}

.transition-grid,
.preset-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
	gap: 0.5em;
}

.transition-card,
.preset-card {
	display: flex;
	flex-direction: column;
	min-width: 0;
	gap: 0.5em;
	padding: 0.5em;
	color: #cfcfcf;
	background: #171717;
	border: 1px solid transparent;
	border-radius: 8px;
	cursor: pointer;
	text-align: left;
	transition: background 0.12s ease, border-color 0.12s ease;
}

.remove-transition {
	height: 30px;
	color: #ffd7d7;
	background: #322225;
	border: 1px solid #5a2d35;
	border-radius: 6px;
	font-size: var(--font-size-xs);
	cursor: pointer;
}

.remove-transition:hover {
	background: #3b262b;
	border-color: #7a3a44;
}

.transition-card:hover,
.transition-card[data-active],
.preset-card:hover {
	border-color: transparent;
	background: #202020;
}

.transition-card[data-active] {
	border-color: color-mix(in srgb, var(--prime) 55%, #4a4a4a);
}

.transition-card:active {
	cursor: grabbing;
}

.transition-preview,
.text-preview {
	width: 100%;
	height: auto;
	background: #222;
	aspect-ratio: 16 / 9;
	border-radius: 6px;
}

.text-preview {
	background: linear-gradient(145deg, #29292d, #101012);
	fill: #f5f5f5;
	font-family: Inter, ui-sans-serif, system-ui, sans-serif;
	text-shadow: none;
}

.transition-name {
	max-width: 100%;
	color: #d8d8d8;
	font-size: var(--font-size-xs);
	font-weight: 500;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.placeholder,
.status {
	color: #8f8f8f;
	font-size: var(--font-size-xs);
}

.status {
	margin: 0;
}

.placeholder {
	margin: auto;
	text-align: center;
}

}`

