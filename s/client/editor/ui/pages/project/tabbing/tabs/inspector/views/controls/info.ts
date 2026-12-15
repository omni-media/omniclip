
import {html} from "lit"
import {shadow, useCss} from "@e280/sly"
import {Item} from "@omnimedia/omnitool"

import {controlsStyles} from "./styles.css.js"
import themeCss from "../../../../../../../../theme.css.js"
import {EditorContext} from "../../../../../../../../context/context.js"

export const InfoControls = shadow((context: EditorContext, item: Item.Any) => {
	useCss(themeCss, controlsStyles)

	return html`
		<div class="controls-group">
			<h4 class="heading">File Info</h4>
			<p>Metadata (FPS, resolution, etc.) for item ${item.id} will go here.</p>
		</div>
	`
})
