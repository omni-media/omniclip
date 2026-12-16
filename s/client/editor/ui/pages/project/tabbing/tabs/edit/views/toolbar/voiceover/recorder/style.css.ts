import {css} from "lit"

export default css`

:host {
	--accent: #382528;
	--accent-hover: #4b2e33;
	--accent-icon: #ff929b;
}

wa-select wa-icon { color: #999; }
wa-switch::part(label) { translate: 0 1px; }
.footer { margin-top: 8px; }

wa-button[variant="danger"]::part(base) {
	background: #702d34;
	color: white;
}
`
