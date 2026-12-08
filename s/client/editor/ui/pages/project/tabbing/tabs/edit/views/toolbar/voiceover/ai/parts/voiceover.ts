
import {signal} from "@e280/strata"
import type {Media} from "@omnimedia/omnitool"

import {voices} from "./constants.js"
import {generateSpeech} from "./api.js"
import {addVoiceover} from "../../add.js"
import {cloudStore} from "../../../../../../../../../../logic/api/store.js"
import type {EditorContext} from "../../../../../../../../../../../context/context.js"

type PendingVoiceover = {blob: Blob, position: number, viewedId: string, media?: Media}

export class AiVoiceoverController {
	readonly text = signal("")
	readonly rate = signal(1)
	readonly error = signal("")
	readonly playing = signal(false)
	readonly voice = signal(voices[0].id)
	readonly phase = signal<"idle" | "previewing" | "generating" | "saving" | "failed">("idle")


	#disposed = false
	#player?: HTMLAudioElement
	#pending?: PendingVoiceover

	constructor(private context: EditorContext, private onSaved: () => void) {}

	get hasPendingAudio() { return !!this.#pending }

	dispose() {
		this.#disposed = true
		this.stopPreview()
	}

	stopPreview = () => {
		this.#player?.pause()
		this.#player = undefined
		this.playing(false)
	}


	preview = async () => {
		if (this.playing()) return this.stopPreview()
		this.phase("previewing")
		this.error("")
		const player = this.#player = new Audio(`/assets/voices/${encodeURIComponent(this.voice())}.mp3`)
		player.onended = () => this.playing(false)
		try {
			await player.play()
			if (this.#player === player) this.playing(true)
		}
		catch { if (this.#player === player) this.error("Could not play the voice sample.") }
		finally { this.phase("idle") }
	}

	async #loadMedia(pending: PendingVoiceover) {
		if (pending.media)
			return pending.media

		const {cargo} = this.context.controllers
		const name = `AI voiceover ${new Date().toISOString().replaceAll(":", "-")}.wav`
		const file = new File([pending.blob], name, {type: "audio/wav"})
		const [hash] = await cargo.projectLibrary.upload([file], cargo.projectLibrary.config.root)

		if (this.#disposed)
			return

		return pending.media = await cargo.loadMedia({hash, mime: file.type, label: file.name})
	}

	save = async () => {
		const pending = this.#pending
		if (!pending) return
		this.phase("saving")
		this.error("")
		try {
			const media = await this.#loadMedia(pending)
			if (this.#disposed || !media) return
			addVoiceover(this.context, media, pending.viewedId, pending.position)
		}
		catch (cause) {
			if (this.#disposed) {
				console.error("Could not save generated voiceover", cause)
				void this.context.toasts.show("Could not save the generated voiceover.", "danger")
				return
			}
			this.error(cause instanceof Error ? cause.message : "Could not add the voiceover.")
			this.phase("failed")
			return
		}
		this.#pending = undefined
		this.text("")
		this.phase("idle")
		this.onSaved()
	}

	generate = async () => {
		this.stopPreview()
		this.phase("generating")
		this.error("")
		const position = this.context.session.$playhead()
		const viewedId = this.context.session.$viewedItemId()
		try {
			const blob = await generateSpeech(this.text(), this.voice(), this.rate())
			if (this.#disposed) return
			this.#pending = {blob, position, viewedId}
			await this.save()
		}
		catch (cause) {
			this.error(cause instanceof Error ? cause.message : "Could not generate voiceover.")
			this.phase("idle")
		}
		finally { void cloudStore.refreshBalance() }
	}

	getPendingAudio() { return this.#pending?.blob }

	reset() {
		this.stopPreview()
		this.#pending = undefined
		this.error("")
		this.phase("idle")
	}
}

