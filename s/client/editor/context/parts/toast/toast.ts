
import "@awesome.me/webawesome/dist/components/toast/toast.js"
import type {ToastCreateOptions} from "@awesome.me/webawesome/dist/components/toast/toast.js"

export class ToastManager {
	#stack = document.createElement("wa-toast")

	constructor() {
		this.#stack.placement = "bottom-end"
		this.#stack.style.padding = "16px"
	}

	show(message: string, variant: ToastCreateOptions["variant"] = "neutral") {
		return this.#stack.create(message, {variant})
	}

	render() {
		return this.#stack
	}
}

