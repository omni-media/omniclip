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

:host {
	display: contents;
}


wa-divider {
	--color: #303030;
	--spacing: 4px;
	margin-inline: 6px;
}

[slot="icon"] {
	display: flex;
	color: #aaa;

	svg {
		width: 14px;
		height: 14px;
	}
}

wa-dropdown-item.danger {
	color: #ff9393;

	[slot="icon"] { color: inherit; }

	&:is(:hover, :focus-visible):not([disabled]) {
		background: #382326;
	}
}

button {
	all: unset;
	position: fixed;
	width: 1px;
	height: 1px;
	opacity: 0;
	pointer-events: none;
}

}`
