
import {css} from "lit"
export default css`@layer view {

:host {
	display: block;

	width: 100%;
	height: 100%;
	margin: auto;
}

[view="shiny-drawer"] {
	display: block;
	width: 100%;
	height: 100%;
	--button-size: 2.3em;
	--drawer-height: 100%;
	--blanket-bg: rgb(0 0 0 / 0.35);
	--blanket-backdrop-filter: none;
	--slate-bg: #151515;
}

[view="shiny-drawer"]::part(button) {
	top: 6px;
	width: auto;
	height: 28px;
	margin-left: 0.5em;
	display: grid;
	place-items: center;
	padding: 0 7px;
	color: #777;
	background: transparent;
	border-radius: 5px;
	opacity: 1;
	transition: background 0.12s ease, color 0.12s ease;
}

@media (min-width: 1024px) {
	[view="shiny-drawer"][data-editor]::part(button) {
		top: 7px;
		margin-left: 7px;
		width: 131px;
		height: 34px;
		box-sizing: border-box;
		border-radius: 9px;
		background: #141414;

		&:hover { background: #242424; }
	}
}

[view="shiny-drawer"][data-projects]::part(button) {
	top: 15px;
}

[view="shiny-drawer"]::part(button):hover {
	color: #aaa;
	background: #ffffff09;
}

[view="shiny-drawer"]::part(button):focus-visible { outline: 2px solid #89b6ff; outline-offset: 2px; }

[view="shiny-drawer"]:state(opened)::part(button) {
	display: none;
}

[view="shiny-drawer"]::part(tray) {
	width: min(232px, calc(100% - var(--button-size)));
	z-index: 11;
}

[view="shiny-drawer"]::part(slate) {
	background: #151515;
	border-bottom-right-radius: 12px;
	overflow: hidden;
	border-right: 1px solid #ffffff08;
	box-shadow: 8px 0 28px rgb(0 0 0 / 0.2);
}

[view="shiny-drawer"]::part(blanket) {
	z-index: 10;
	background: rgb(0 0 0 / 0.35);
	backdrop-filter: none;
}

.navigation-trigger { display: flex; align-items: center; }
.navigation-label { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.editor-menu-brand { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; color: #d5d5d5; }
.editor-menu-brand img, nav h2 img { display: block; width: auto; height: 16px; }
.editor-menu-brand > svg { margin-left: 2px; color: #888; }

nav {
	display: flex;
	flex-direction: column;
	gap: 2px;
	padding: 8px;
	font-family: Inter, ui-sans-serif, system-ui, sans-serif;
	font-size: var(--font-size-xs);
	text-shadow: none;

	h2 {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin: 0 0 4px;
		padding: 0 0 8px 8px;
		border-bottom: 1px solid #ffffff0f;
	}

	a, .drawer-close {
		display: flex;
		align-items: center;
		border-radius: 7px;
		color: #ccc;
		cursor: pointer;
		text-decoration: none;
		transition: background 120ms ease, color 120ms ease;

		&:hover { background: #292929; color: white; }
		&:focus-visible { outline: 2px solid #89b6ff; }
	}

	.drawer-close {
		justify-content: center;
		width: 28px;
		height: 28px;
		padding: 0;
		border: none;
		background: transparent;
		font-size: 14px;
	}

	a {
		gap: 10px;
		padding: 0 10px;
		min-height: 34px;

		&[aria-current="page"] { background: #333; color: white; }
	}

	wa-icon { opacity: 0.8; }
}

section {
	width: 100%;
	height: 100%;
	background: #151515;

	> sly-shadow {
		display: flex;
		flex-direction: column;
		height: 100%;
	}
}

}`
