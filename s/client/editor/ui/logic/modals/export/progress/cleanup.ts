
import {days} from "@e280/stz"

export const exportPrefix = "omniclip-export-"

export async function cleanupStaleExports() {
	if (!navigator.storage?.getDirectory) return
	const root = await navigator.storage.getDirectory()
	for await (const [name, handle] of root.entries()) {
		if (!name.startsWith(exportPrefix) || handle.kind !== "file") continue
		try {
			const file = await handle.getFile()
			if (Date.now() - file.lastModified > days(7))
				await root.removeEntry(name)
		}
		catch (error) {
			if (!(error instanceof DOMException && error.name === "NotFoundError")) throw error
		}
	}
}
