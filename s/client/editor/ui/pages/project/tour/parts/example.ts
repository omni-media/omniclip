import {Kind, type Id} from "@omnimedia/omnitool"

import type {TourStep} from "../types.js"
import type {EditorContext} from "../../../../../context/context.js"

type InspectorTab = NonNullable<TourStep["inspectorTab"]>

function findExample(context: EditorContext, tab: InspectorTab) {
	const {session} = context
	const accepts = (item: {kind: Kind}) =>
		[Kind.Video, Kind.Clip, Kind.Image].includes(item.kind)
		|| (tab !== "ai" && [Kind.Text, Kind.Caption].includes(item.kind))
		|| (tab !== "effects" && item.kind === Kind.Audio)
	const selected = session.index.getItemMaybe(session.$selectedItem())
	if (selected && accepts(selected)) return selected
	return session.timeline.state.items.find(accepts)
}

async function loadExample(context: EditorContext) {
	const response = await fetch("/assets/transitions/day.webp")
	if (!response.ok) throw new Error("Could not load the tour image.")
	const file = new File([await response.blob()], "Daylight.webp", {type: "image/webp"})
	const {cargo} = context.controllers
	const [hash] = await cargo.projectLibrary.upload([file], cargo.projectLibrary.config.root)
	return cargo.loadMedia({hash, mime: file.type, label: file.name})
}

export function createExamples(context: EditorContext) {
	const {session} = context
	const added = new Set<Id>()
	let restore = () => {}
	let closed = false

	async function ensureExample(tab: InspectorTab) {
		const existing = findExample(context, tab)
		if (existing) return existing
		try {
			const media = await loadExample(context)
			if (closed) return
			const existing = findExample(context, tab)
			if (existing) return existing

			const item = session.appendItem(omni => omni.image(media, {label: "Daylight"}))
			if (item) added.add(item.id)
			return item
		}
		catch (error) {
			console.error("Could not add the tour example", error)
		}
	}

	async function select(step: TourStep) {
		restore()
		restore = () => {}
		const previous = session.$selectedItem()
		const id = step.selectStructure ? session.timeline.state.rootId
			: step.inspectorTab ? (await ensureExample(step.inspectorTab))?.id : null
		if (closed || !id || !session.index.getItemMaybe(id)) return
		session.$selectedItem(id)
		restore = () => {
			if (session.$selectedItem() === id)
				session.$selectedItem(previous)
		}
	}

	function dispose() {
		closed = true
		restore()
		for (const id of added)
			if (session.index.getItemMaybe(id))
				session.deleteClip(id)
		added.clear()
	}

	return {select, dispose}
}

export function openInspectorTab(page: ShadowRoot, tab: InspectorTab) {
	const inspector = page.querySelector(".inspector-panel > sly-shadow")?.shadowRoot
	const controls = inspector?.querySelector("sly-shadow")?.shadowRoot
	controls?.querySelector<HTMLButtonElement>(`[data-tab="${tab}"]`)?.click()
}
