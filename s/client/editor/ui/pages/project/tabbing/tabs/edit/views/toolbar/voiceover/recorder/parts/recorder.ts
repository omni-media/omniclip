
import {signal} from "@e280/strata"

import {saveRecording} from "./save.js"
import {Microphones} from "./microphones.js"
import type {EditorContext} from "../../../../../../../../../../../context/context.js"

export class Recorder {
	constructor(private context: EditorContext, private onSaved: () => void) {}
	readonly phase = signal<"idle" | "requesting" | "recording" | "stopping" | "saving" | "failed">("idle")
	readonly error = signal("")
	readonly muteTimeline = signal(false)
	#microphones = new Microphones()
	readonly input = this.#microphones.input
	readonly inputs = this.#microphones.inputs
	readonly needsPermission = this.#microphones.needsPermission
	readonly refreshInputs = this.#microphones.refreshInputs
	#state = {
		recorder: undefined as MediaRecorder | undefined,
		stream: undefined as MediaStream | undefined,
		recording: undefined as Blob | undefined,
		position: 0,
		viewedId: "",
		inserted: false,
		playingTimeline: false,
		mutedTimeline: false,
		disposed: false,
		generation: 0,
	}

	#releaseResources = () => {
		this.#state.stream?.getTracks().forEach(track => track.stop())
		this.#state.stream = undefined
		if (this.#state.playingTimeline) this.context.session.playback.pause()
		this.#state.playingTimeline = false
		if (this.#state.mutedTimeline) {
			this.context.session.playback.setMuted(false)
			this.#state.mutedTimeline = false
		}
	}

	#cancelRecording = () => {
		// Invalidate pending microphone requests and recorder callbacks.
		this.#state.generation++
		if (this.#state.recorder?.state === "recording") this.#state.recorder.stop()
		this.#releaseResources()
	}

	dispose() {
		this.#state.disposed = true
		this.#microphones.dispose()
		this.#cancelRecording()
	}

	requestMicrophoneAccess = async () => {
		const generation = this.#state.generation
		const granted = await this.#microphones.requestAccess()
		if (generation !== this.#state.generation) return
		this.error(granted ? "" : "Allow microphone access to choose an input.")
	}

	#finishRecording = (recorder: MediaRecorder, chunks: Blob[], generation: number) => {
		if (generation !== this.#state.generation) return
		this.#releaseResources()
		const type = chunks.find(chunk => chunk.type)?.type || recorder.mimeType
		const recording = this.#state.recording = new Blob(chunks, {type})
		if (!recording.size || this.error()) {
			this.error(this.error() || "No audio was recorded. Please try again.")
			this.phase("idle")
			return
		}
		void this.save()
	}

	#beginRecording = (stream: MediaStream, generation: number) => {
		this.#state.stream = stream
		this.context.session.playback.pause()
		this.#state.position = this.context.session.$playhead()
		this.#state.viewedId = this.context.session.$viewedItemId()

		const chunks: Blob[] = []
		const recorder = this.#state.recorder = new MediaRecorder(stream)
		recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data) }
		recorder.onerror = () => {
			if (generation === this.#state.generation)
				this.error("Recording failed. Please try again.")
		}
		recorder.onstop = () => this.#finishRecording(recorder, chunks, generation)
		recorder.start()
		this.phase("recording")

		if (this.muteTimeline()) {
			this.#state.mutedTimeline = true
			this.context.session.playback.setMuted(true)
		}
		this.#state.playingTimeline = true
		this.context.session.playback.toggle()
	}

	start = async () => {
		this.error("")
		this.phase("requesting")
		const generation = ++this.#state.generation
		const input = this.input()
		try {
			const stream = await navigator.mediaDevices.getUserMedia({
				audio: {echoCancellation: false, ...(input === "default" ? {} : {deviceId: {exact: input}})},
			})
			if (generation !== this.#state.generation) {
				stream.getTracks().forEach(track => track.stop())
				return
			}
			this.#beginRecording(stream, generation)
		}
		catch (cause) {
			if (generation !== this.#state.generation) return
			this.#cancelRecording()
			this.error(cause instanceof Error ? cause.message : "Could not start recording.")
			this.phase("idle")
		}
	}

	stop = () => {
		this.phase("stopping")
		if (this.#state.recorder?.state === "recording") this.#state.recorder.stop()
	}

	reset = () => {
		this.#cancelRecording()
		this.#state.recording = undefined
		this.#state.inserted = false
		this.error("")
		this.phase("idle")
	}

	save = async () => {
		const {recording} = this.#state
		if (!recording) return
		this.phase("saving")
		this.error("")
		try {
			await saveRecording(this.context, recording, this.#state, () => this.#state.disposed)
		}
		catch (cause) {
			if (this.#state.disposed) return
			this.error(cause instanceof Error ? cause.message : "Could not save the recording.")
			this.phase("failed")
			return
		}
		if (this.#state.disposed) return
		this.reset()
		this.onSaved()
	}

}

