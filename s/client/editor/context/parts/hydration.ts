
import {dedupe} from "@e280/stz"
import {Datafile, Kind} from "@omnimedia/omnitool"

import {Strata} from "./strata.js"
import {Idx} from "../../ui/logic/parts/index.js"
import type {CargoController} from "../controllers/cargo.js"

export async function hydrateProject(
	cargo: CargoController,
	strata: Strata
) {
	const hashes = dedupe(strata.timeline.state.items
		.filter(Idx.isMediaItem)
		.map(item => item.mediaHash))
	for (const hash of hashes) {
		const item = cargo.editorLibrary.findByHash(hash)
		if (item)
			await cargo.loadMedia({...item.specimen, hash})
	}

	// hydrate saved bg remover images for omnitool to use
	for (const meta of strata.trunk.get().metadata.items.filter(item => item.bgRemoved)) {
		const item = strata.timeline.state.items.find(item => item.id === meta.itemId)
		const image = item?.kind === Kind.Image
			? item
			: undefined

		if (!image)
			continue

		const cask = await cargo.cellar.load(image.mediaHash)
		await cargo.project.load({
			[image.mediaHash]: Datafile.make(new Blob([cask.file], {type: "image/png"}), {
				filename: `${image.mediaHash}.png`,
				hash: image.mediaHash
			}),
		})
	}
}


