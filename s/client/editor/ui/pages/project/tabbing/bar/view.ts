
import {html} from "lit"
import {shadow, useCss} from "@e280/sly"
import {repeat} from "lit/directives/repeat.js"

import styleCss from "./style.css.js"
import {TabManager} from "../../../../logic/parts/tab-manager.js"
import themeCss from "../../../../../theme.css.js"

const tools = {
	edit: {label: "Timeline", icon: "film"},
	browser: {label: "Media", icon: "folder-open"},
	outliner: {label: "Clips", icon: "layer-group"},
	inspector: {label: "Inspect", icon: "sliders"},
	audio: {label: "Mixer", icon: "volume-high"},
}

export const TabBar = shadow((manager: TabManager) => {
	useCss(themeCss, styleCss)

	return html`
		<nav aria-label="Editor panels">
			${repeat(manager.tabs(), tab => tab.id, tab => html`
				<button
					aria-pressed=${tab.id === manager.activeTabId()}
					@click=${() => manager.switchTo(tab.id)}>
					<wa-icon name=${tools[tab.id].icon}></wa-icon>
					${tools[tab.id].label}
				</button>
			`)}
		</nav>
	`
})
