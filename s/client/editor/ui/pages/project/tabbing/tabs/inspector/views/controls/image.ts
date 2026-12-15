
import {html} from "lit"
import {shadow, useCss} from "@e280/sly"
import {Item} from "@omnimedia/omnitool"

import {controlsStyles} from "./styles.css.js"
import {FiltersControls} from "./filters/view.js"
import {AnimationsControls} from "./animations/view.js"
import themeCss from "../../../../../../../../theme.css.js"
import {renderVisualProperties} from "./visual-properties.js"
import {ItemControlTabs, itemControlTabsCss} from "./control-tabs.js"
import {BackgroundRemoverControls} from "./background-remover/view.js"
import {EditorContext} from "../../../../../../../../context/context.js"

export const ImageControls = shadow((context: EditorContext, item: Item.Image) => {
	useCss(themeCss, controlsStyles, itemControlTabsCss)

	return html`
		${ItemControlTabs({
			properties: renderVisualProperties(context, item),
			effects: html`
				${FiltersControls(context, item)}
				${AnimationsControls(context, item)}
			`,
			ai: html`
				${BackgroundRemoverControls(context, item)}
			`,
		})}
	`
})

