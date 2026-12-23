import {css, html} from "lit"
import {shadow, useCss, useMount, useSignal} from "@e280/sly"

export const GifPreview = shadow(({src, label}: {src: string, label: string}) => {
	useCss(css`
		:host, .preview { display: block; width: 100%; height: 100%; }
		img { display: block; width: 100%; height: 100%; object-fit: contain; }
	`)
	const hovering = useSignal(false)
	const still = useSignal<string | undefined>(undefined)

	useMount(() => {
		let disposed = false
		void (async () => {
			const bitmap = await createImageBitmap(await fetch(src).then(response => response.blob()))
			try {
				const canvas = document.createElement("canvas")
				canvas.width = bitmap.width
				canvas.height = bitmap.height
				canvas.getContext("2d")?.drawImage(bitmap, 0, 0)
				if (!disposed) still(canvas.toDataURL("image/png"))
			}
			finally {
				bitmap.close()
			}
		})().catch(error => console.error("GIF thumbnail failed", error))
		return () => { disposed = true }
	})

	const preview = hovering() ? src : still()
	return html`<div class="preview" @pointerenter=${() => hovering(true)} @pointerleave=${() => hovering(false)}>
		${preview ? html`<img src=${preview} alt=${label} draggable="false" />` : null}
	</div>`
})
