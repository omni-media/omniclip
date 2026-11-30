
import type {MediaSchema} from "@e280/quay"

import {MediaItem} from "../tabs/browser/views/media-item-preview/view.js"

export function getFiles(item: MediaItem) {
	const files: MediaSchema["specimens"]["file"][] = []
	for (const [child] of item.crawl()) {
		if (child.isKind("file"))
			files.push(child.specimen)
	}
	return files
}
