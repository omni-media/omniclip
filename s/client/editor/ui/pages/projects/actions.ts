
import {MediaLibrary} from "@e280/quay"
import {Kv, StorageMagazine} from "@e280/kv"

import {Strata} from "../../../context/parts/strata.js"

export async function renameProject(id: string, name: string) {
	const strata = new Strata(id)
	if (!await Strata.hasProject(id))
		throw new Error("Project no longer exists.")
	await strata.vault.load()
	strata.metadata.mutate(metadata => metadata.name = name)
	await strata.save()
}

export async function deleteProject(id: string) {
	await MediaLibrary.clear("omniclip", id)
	await new Kv(new StorageMagazine()).scope(...Strata.storageScope).delete(id)
}
