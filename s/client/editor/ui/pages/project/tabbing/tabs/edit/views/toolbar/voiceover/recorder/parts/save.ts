
import {ms} from "@omnimedia/omnitool"

import {addVoiceover} from "../../add.js"
import type {EditorContext} from "../../../../../../../../../../../context/context.js"

type RecordingLocation = {viewedId: string, position: number, inserted: boolean}

function makeRecordingFile(recording: Blob) {
	const baseType = recording.type.split(";", 1)[0].trim().toLowerCase()
	const extension = new Map([
		["audio/webm", "webm"],
		["audio/mp4", "m4a"],
		["audio/ogg", "ogg"],
	]).get(baseType)
	if (!extension) throw new Error("Could not identify the recording format.")
	const timestamp = new Date().toISOString().replaceAll(":", "-")
	return new File([recording], `Voiceover ${timestamp}.${extension}`, {type: recording.type})
}

export async function saveRecording(
	context: EditorContext,
	recording: Blob,
	location: RecordingLocation,
	isDisposed: () => boolean,
) {
	if (!location.inserted) {
		const file = makeRecordingFile(recording)
		const {cargo} = context.controllers

		const [hash] = await cargo.projectLibrary.upload([file], cargo.projectLibrary.config.root)
		if (isDisposed()) return

		const media = await cargo.loadMedia({hash, mime: file.type, label: file.name})
		if (isDisposed()) return

		addVoiceover(context, media, location.viewedId, location.position)
		location.inserted = true
	}

	await context.session.playback.update(context.strata.timeline.state)
	if (isDisposed()) return
	context.session.seekPlayhead(ms(location.position))
	await context.session.playback.seek(location.position)
}

