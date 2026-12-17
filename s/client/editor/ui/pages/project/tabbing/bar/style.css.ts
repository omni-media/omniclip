import {css} from "lit"

export default css`@layer view {

nav {
	display: flex;
	height: 100%;
	background: #141414;
	padding: 3px;
	border-radius: 10px;
}

button {
	flex: 1;
	display: grid;
	place-content: center;
	justify-items: center;
	gap: 4px;
	min-height: 48px;
	border: none;
	background: transparent;
	color: #aaa;
	border-radius: 8px;
	font-size: 11px;
	cursor: pointer;
}

wa-icon { font-size: 16px; }

button[aria-pressed="true"] {
	color: #fff;
	background: #2a2a2c;
}

@media (orientation: landscape) {
	nav { flex-direction: column; overflow: auto; }
}

}`
