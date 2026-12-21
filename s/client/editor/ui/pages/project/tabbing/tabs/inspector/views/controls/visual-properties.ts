
import {html} from "lit"
import {Item, Kind} from "@omnimedia/omnitool"

import {CropControls} from "./crop/view.js"
import {TransformControls} from "./transform/view.js"
import {KeyframesControls} from "./keyframes/view.js"
import {CompositingControls} from "./compositing/view.js"
import type {Idx} from "../../../../../../../logic/parts/index.js"
import {EditorContext} from "../../../../../../../../context/context.js"

import "@awesome.me/webawesome/dist/components/details/details.js"
import "@awesome.me/webawesome/dist/components/icon/icon.js"

export function renderVisualProperties(context: EditorContext, item: Item.Text | Item.Caption | Idx.VideoItem | Item.Image) {
	return html`
		<div class="visual-properties">
			<wa-details open icon-placement="start">
				<span slot="summary"><wa-icon name="up-down-left-right"></wa-icon>Transform</span>
				${TransformControls(context, item)}
			</wa-details>

			${KeyframesControls(context, item)}

			${item.kind !== Kind.Text && item.kind !== Kind.Caption ? html`
				<wa-details open icon-placement="start">
					<span slot="summary"><wa-icon name="crop-simple"></wa-icon>Crop</span>
					${CropControls(context, item)}
				</wa-details>
			` : null}

			<wa-details open icon-placement="start">
				<span slot="summary"><wa-icon name="layer-group"></wa-icon>Compositing</span>
				${CompositingControls(context, item)}
			</wa-details>
		</div>
	`
}
