
import {brain, type MediaLibrary} from "@e280/quay"

import {type MediaDrag} from "./drag-drop.js"
import {FolderLabel} from "./views/folder-label.js"
import {FolderPreview} from "./views/folder-preview.js"
import {type MediaItem, MediaItemPreview} from "./views/media-item-preview/view.js"

type SetupMediaGroupOptions = {
	group: string
	library: MediaLibrary
	drag: MediaDrag
	onAdd: (event: Event, item: MediaItem) => Promise<void>
	onRemove: (event: Event, item: MediaItem) => Promise<void>
	onError: (error: unknown) => void
}

export function setupMediaGroup({group, library, drag, onAdd, onRemove, onError}: SetupMediaGroupOptions) {
	library.config.renderLabel = item => item.isKind("folder") ? FolderLabel(library, item, onError) : item.specimen.label
	library.config.renderPreview = item => item.isKind("folder")
		? FolderPreview(library, item, drag, event => { void onRemove(event, item).catch(onError) })
		: MediaItemPreview({
			item,
			library,
			drag,
			onAdd: event => { void onAdd(event, item).catch(onError) },
			onRemove: event => { void onRemove(event, item).catch(onError) },
		})

	return brain.setGroup(group, library)
}

