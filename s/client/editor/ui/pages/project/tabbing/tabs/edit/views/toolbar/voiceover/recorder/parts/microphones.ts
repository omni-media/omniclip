
import {signal} from "@e280/strata"

export class Microphones {
	readonly input = signal("default")
	readonly inputs = signal<MediaDeviceInfo[]>([])
	readonly needsPermission = signal(false)

	#disposed = false
	#devices = navigator.mediaDevices

	constructor() {
		this.#devices?.addEventListener("devicechange", this.#onDeviceChange)
	}

	#onDeviceChange = () => { void this.refreshInputs().catch(() => {}) }

	dispose() {
		this.#disposed = true
		this.#devices?.removeEventListener("devicechange", this.#onDeviceChange)
	}

	refreshInputs = async () => {
		const devices = await this.#devices.enumerateDevices()
		if (this.#disposed) return

		const microphones = devices.filter(device => device.kind === "audioinput")
		const selected = this.input()
		this.needsPermission(!microphones.some(device => device.label))
		this.inputs(microphones.filter(({deviceId, label}) =>
			label && deviceId && deviceId !== "default" && deviceId !== "communications"
		))
		if (selected !== "default" && !microphones.some(device => device.deviceId === selected))
			this.input("default")
	}

	requestAccess = async () => {
		try {
			const stream = await this.#devices.getUserMedia({audio: {echoCancellation: false}})
			try {
				await this.refreshInputs()
			}
			finally {
				stream.getTracks().forEach(track => track.stop())
			}
			return true
		}
		catch {
			return false
		}
	}
}

