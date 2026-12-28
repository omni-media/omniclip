
import {Assets, RendererType, type Renderer, type Texture} from "pixi.js"
import {makeTransition, type TransitionName} from "@omnimedia/omnitool"

const width = 160
const height = 90

// These effects obscure both images near the midpoint.
const early = new Set<TransitionName>(["CircleCrop", "DreamyZoom", "Rectangle", "RectangleCrop", "StereoViewer"])

export function createTransitionPreviews(renderer: Renderer) {
	const pending = new Set<HTMLCanvasElement>()
	let images: Texture[] | undefined
	let frame = 0

	const preview = (canvas: HTMLCanvasElement) => {
		const name = canvas.dataset.name as TransitionName
		const transition = makeTransition({renderer, name})
		const [from, to] = images!
		const ctx = canvas.getContext("2d")!

		const image = ctx.createImageData(width, height)
		const draw = (progress: number) => {
			const texture = transition.render({from, to, width, height, progress})
			const {pixels} = renderer.extract.pixels(texture)
			image.data.set(pixels)
			ctx.putImageData(image, 0, 0)
		}

		const still = () => draw(early.has(name) ? 0.21 : 0.42)
		let animation = 0
		let pause = 0
		const play = () => {
			cancelAnimationFrame(animation)
			clearTimeout(pause)
			const start = performance.now()
			const tick = (now: number) => {
				const progress = Math.min(1, Math.max(0, now - start) / 900)
				draw(progress)
				if (progress < 1) animation = requestAnimationFrame(tick)
				else pause = window.setTimeout(play, 1500)
			}
			animation = requestAnimationFrame(tick)
		}
		const stop = () => {
			cancelAnimationFrame(animation)
			clearTimeout(pause)
			still()
		}

		still()
		const card = canvas.parentElement!
		card.onpointerenter = play
		card.onpointerleave = stop
		if (card.matches(":hover")) play()
		return () => {
			cancelAnimationFrame(animation)
			clearTimeout(pause)
			card.onpointerenter = card.onpointerleave = null
			transition.dispose()
		}
	}

	const visible = new Map<HTMLCanvasElement, () => void>()
	const renderNext = () => {
		frame = 0
		const canvas = pending.values().next().value
		if (!canvas || !images) return
		pending.delete(canvas)
		visible.set(canvas, preview(canvas))
		if (pending.size) frame = requestAnimationFrame(renderNext)
	}

	const observer = new IntersectionObserver(entries => {
		for (const entry of entries) {
			const canvas = entry.target as HTMLCanvasElement
			if (entry.isIntersecting) pending.add(canvas)
			else release(canvas)
		}
		if (!frame) frame = requestAnimationFrame(renderNext)
	})

	function release(canvas: HTMLCanvasElement) {
		pending.delete(canvas)
		visible.get(canvas)?.()
		visible.delete(canvas)
	}

	let loading = false
	return {
		observe(canvas: HTMLCanvasElement) {
			if (renderer.type !== RendererType.WEBGL) {
				canvas.style.background = 'center / cover url("/assets/transitions/day.webp")'
				return () => { canvas.style.background = "" }
			}
			if (!loading) {
				loading = true
				Promise.all(["day", "sunset"].map(name =>
					Assets.load<Texture>(`/assets/transitions/${name}.webp`)
				)).then(textures => {
					images = textures
					if (pending.size && !frame) frame = requestAnimationFrame(renderNext)
				})
			}
			observer.observe(canvas)
			return () => {
				observer.unobserve(canvas)
				release(canvas)
			}
		},
		dispose() {
			observer.disconnect()
			cancelAnimationFrame(frame)
			pending.clear()
			for (const dispose of visible.values()) dispose()
			visible.clear()
		}
	}
}

