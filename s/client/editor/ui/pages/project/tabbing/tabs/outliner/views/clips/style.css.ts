
import {css} from "lit"

export default css`@layer view {

:host {
	display: block;
}

.search-bar { margin: 8px; }

.outliner-content {
	padding: 0 7px 7px;
}

.placeholder {
	color: #9d9d9d;
	font-size: var(--font-size-xs);
	text-align: center;
	padding: 2em;
}

wa-tree {
	--indent-size: 1em;
	--indent-guide-width: 0;
}

wa-tree-item {
	&::part(item) {
		min-height: 32px;
		padding-right: 8px;
		border-radius: 7px;
		background: transparent;
	}

	&::part(item):hover { background: #1c1c1c; }
	&[data-active]::part(item) {
		background: #292929;
		box-shadow: inset 0 0 0 1px #393939;
	}

	&[data-structure] > .item-row .icon { color: #bcbaca; }
	&[data-active] > .item-row .label { color: #fff; }

	&[data-structure] > .item-row .label {
		color: #eee;
		font-weight: 600;
	}

	&[data-root]::part(item) {
		padding-left: 6px;
	}

	&::part(expand-button) {
		font-size: 9px;
		width: 20px;
		opacity: 0.6;
	}

	&[data-root]::part(expand-button) {
		display: none;
	}

	&::part(label) {
		flex: 1;
		min-width: 0;
	}
}

.item-row {
	display: grid;
	grid-template-columns: 16px minmax(0, 1fr) auto auto;
	position: relative;
	align-items: center;
	gap: 7px;
	min-width: 0;
	width: 100%;
	padding-left: 6px;
}

.color-swatch {
	position: absolute;
	left: 0;
	width: 3px;
	height: 15px;
	border-radius: 2px;
}

.gap-icon {
	width: 15px;
	height: 11px;
	border: 1px solid #686868;
	border-radius: 3px;
	background: repeating-linear-gradient(135deg, transparent 0 2px, #555 2px 3px);
}

.icon {
	display: flex;
	align-items: center;
	color: #9a9a9a;
}

.icon svg, .scope-icon svg {
	width: 1em;
	height: 1em;
}

.scope-icon {
	display: flex;
	align-items: center;
	gap: 0.25em;
	font-size: 0.8em;
	color: #777;
}

.label {
	color: #d0d0d0;
	font-size: var(--font-size-xs);
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.duration {
	color: #999;
	font-variant-numeric: tabular-nums;
	font-size: var(--font-size-xs);
	justify-self: end;
}

}`

