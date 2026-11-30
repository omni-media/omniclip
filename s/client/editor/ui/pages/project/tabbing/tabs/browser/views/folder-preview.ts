
import {css, html} from "lit"
import {shadow, useCss} from "@e280/sly"
import {type MediaLibrary} from "@e280/quay"

import {type MediaDrag} from "../drag-drop.js"
import {getFiles} from "../../../utils/get-files.js"
import {type MediaItem} from "./media-item-preview/view.js"

export const FolderPreview = shadow((library: MediaLibrary, item: MediaItem, drag: MediaDrag, onRemove: (event: Event) => void) => {
	useCss(css`
		:host {
			display: block;
			width: 100%;
			height: 100%;
		}

		.folder {
			position: relative;
			display: grid;
			place-items: center;
			width: 100%;
			height: 100%;
		}

		.count {
			position: absolute;
			top: 4px;
			left: 4px;
			padding: 2px 4px;
			border-radius: 4px;
			background: #0009;
			color: var(--quay-text);
			font-size: var(--font-size-xs);
			font-variant-numeric: tabular-nums;
			line-height: 1;
		}

		.folder[data-hover] {
			outline: 1px solid var(--quay-accent);
			outline-offset: -2px;
		}

		.remove {
			position: absolute;
			display: grid;
			place-items: center;
			top: 4px;
			right: 4px;
			width: 20px;
			height: 20px;
			padding: 0;
			border: 0;
			border-radius: 4px;
			background: rgb(0 0 0 / 54%);
			color: white;
			font-size: 11px;
			cursor: pointer;
			opacity: 0;
			transition: background 120ms ease, opacity 120ms ease;
		}

		.folder:hover .remove, .remove:focus-visible {
			opacity: 1;
		}

		.remove:hover {
			background: rgb(190 42 42 / 90%);
		}

		.remove:disabled {
			display: none;
		}
	`)

	const dropzone = drag.target(library, () => item)
	const files = getFiles(item)
	const uploading = files.some(file => !file.hash)
	return html`
		<div class="folder" ?data-hover=${dropzone.hovering}
			@dragover=${dropzone.dragover}
			@dragleave=${dropzone.dragleave}
			@drop=${dropzone.drop}>
			<span class="count">${files.length}</span>
			${library.config.renderIcon(item, false)}
			${library.permissions(item).delete ? html`
				<button class="remove" title="Remove folder" aria-label="Remove folder"
					?disabled=${uploading} @click=${onRemove}>
					<wa-icon name="trash"></wa-icon>
				</button>
			` : null}
		</div>
	`
})

