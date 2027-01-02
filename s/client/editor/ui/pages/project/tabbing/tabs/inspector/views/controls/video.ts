
import {html} from "lit"
import {shadow, useCss} from "@e280/sly"
import {Kind} from "@omnimedia/omnitool"

import {SpeedControls} from "./speed.js"
import {FadesControls} from "./fades.js"
import {TagControls} from "./tags/view.js"
import {controlsStyles} from "./styles.css.js"
import {FiltersControls} from "./filters/view.js"
import {CaptionsControls} from "./captions/view.js"
import {AnimationsControls} from "./animations/view.js"
import {AudioProperties, audioStyles} from "./audio.js"
import themeCss from "../../../../../../../../theme.css.js"
import {renderVisualProperties} from "./visual-properties.js"
import type {Idx} from "../../../../../../../logic/parts/index.js"
import {ItemControlTabs, itemControlTabsCss} from "./control-tabs.js"
import {EditorContext} from "../../../../../../../../context/context.js"

export const VideoControls = shadow((context: EditorContext, item: Idx.VideoItem) => {
	useCss(themeCss, controlsStyles, itemControlTabsCss, audioStyles)

	const properties = html`
		${renderVisualProperties(context, item)}
		${SpeedControls(context, item)}
		${item.kind === Kind.Clip ? AudioProperties(context, item) : null}
		${TagControls(context, item.id)}
	`

	return html`
		${ItemControlTabs({
			properties,
			effects: html`
				${FiltersControls(context, item)}
				${AnimationsControls(context, item)}
				${item.kind === Kind.Clip ? FadesControls(context, item) : null}
			`,
			ai: html`
				${CaptionsControls(context, item)}
			`,
		})}
	`
})

