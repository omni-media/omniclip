
import {exportPrefix} from "./cleanup.js"
import {ExportResult} from "../constants.js"

import {ExportConfig} from "@omnimedia/omnitool"
import type {Settings} from "@omnimedia/omniso/settings"

const channels = {mono: 1, stereo: 2, "5.1": 6} as const

export const toOmnitoolExportConfig = (
	settings: ExportResult,
	framerate: number,
	audio: Pick<Settings, "sampleRate" | "channels">,
): ExportConfig => {
	framerate = Number(framerate)
	if (!Number.isFinite(framerate) || framerate <= 0)
		throw new RangeError(`Invalid export frame rate: ${framerate}`)
	const codec = settings.format === "webm" ? "opus" : "aac"
	const sampleRate = Number(audio.sampleRate)

	return {
		container: settings.format,
		framerate,
		audio: {codec, sampleRate, numberOfChannels: channels[audio.channels]},
		video: {
			codec: settings.codec === "h264" ? "avc" : settings.codec,
			bitrate: settings.bitrate * 1000,
		},
	}
}

export function copyFrame(src: HTMLCanvasElement, dst: HTMLCanvasElement) {
	if (dst.width !== src.width) dst.width = src.width
	if (dst.height !== src.height) dst.height = src.height
	dst.getContext("2d")?.drawImage(src, 0, 0)
}

export function createFileSaver(filename: string) {
	let temporary: {root: FileSystemDirectoryHandle, name: string, handle: FileSystemFileHandle} | undefined
	let downloadUrl: string | undefined
	let downloaded = false

	const cleanup = () => {
		if (downloadUrl) {
			URL.revokeObjectURL(downloadUrl)
			downloadUrl = undefined
		}
		if (temporary) {
			const {root, name} = temporary
			temporary = undefined
			void root.removeEntry(name).catch(console.error)
		}
	}

	return {
		async open() {
			if (typeof window.showSaveFilePicker === "function")
				return window.showSaveFilePicker({suggestedName: filename})

			const root = await navigator.storage.getDirectory()
			const name = `${exportPrefix}${crypto.randomUUID()}`
			const handle = await root.getFileHandle(name, {create: true})
			temporary = {root, name, handle}
			return handle
		},
		async download() {
			if (!temporary) return
			downloadUrl = URL.createObjectURL(await temporary.handle.getFile())
			return {url: downloadUrl, filename}
		},
		onDownload() {
			if (!downloaded) window.addEventListener("pagehide", cleanup, {once: true})
			downloaded = true
		},
		cleanup,
		dispose() {
			if (!downloaded) cleanup()
		},
	}
}

