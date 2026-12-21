
import {useOnce} from "@e280/sly"
import {disposer, ev} from "@e280/stz"
import {ref} from "lit/directives/ref.js"

export function useMotion() {
	return useOnce(() => {
		let cleanup: (() => void) | undefined
		return ref(element => {
			cleanup?.()
			if (element) cleanup = mount(element)
		})
	})
}

function mount(main: Element) {
	const dispose = disposer()
	const reduced = matchMedia("(prefers-reduced-motion: reduce)")
	const editor = main.querySelector<HTMLElement>(".editor")!
	dispose.schedule(ev(editor, {
		pointermove(event: PointerEvent) {
			if (reduced.matches || event.pointerType !== "mouse") return
			const rect = editor.getBoundingClientRect()
			editor.style.setProperty("--spot", `${event.clientX - rect.left}px ${event.clientY - rect.top}px`)
		},
		pointerleave() {
			editor.style.removeProperty("--spot")
		},
	}))

	const showcase = main.querySelector(".showcase")!
	let inView = false
	const updatePlayback = () => showcase.classList.toggle("playing", inView && !document.hidden)
	const visibility = new IntersectionObserver(([entry]) => {
		inView = entry.intersectionRatio >= 0.4
		updatePlayback()
	}, {threshold: 0.4})
	visibility.observe(showcase)
	dispose.schedule(
		() => visibility.disconnect(),
		ev(document, {visibilitychange: updatePlayback}),
	)

	const observer = new IntersectionObserver(entries => {
		for (const {target, isIntersecting} of entries) {
			if (target.matches(".copy"))
				target.classList.toggle("visible", isIntersecting)
			else if (isIntersecting) {
				target.classList.add("visible")
				observer.unobserve(target)
			}
		}
	}, {threshold: 0.15})
	main.querySelectorAll(".copy, .hero, .features, article, .art, .start").forEach(node => observer.observe(node))

	return dispose.schedule(() => observer.disconnect())
}

