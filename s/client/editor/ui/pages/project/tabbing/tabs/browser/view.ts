
import {html, svg} from "lit"
import {repeat} from "lit/directives/repeat.js"
import {CanvasTextMetrics, TextStyle} from "pixi.js"
import {disposer, isHappy} from "@e280/stz"
import {shadow, useCss, useOnce, useSignal, useMount, useRender} from "@e280/sly"
import {Item, Media, O, transform, type Transition} from "@omnimedia/omnitool"
import {components as quayComponents, dom, type MediaFormat, type MediaLibrary} from "@e280/quay"

import styleCss from "./style.css.js"
import {renderSearch, searchStyles} from "../search.js"
import {createTransitionPreviews} from "./views/transitions/previews.js"
import {TransitionPreview} from "./views/transitions/view.js"
import {setupMediaGroup} from "./setup.js"
import {MediaDrag} from "./drag-drop.js"
import {Breadcrumb} from "./views/breadcrumb.js"
import {getFiles} from "../../utils/get-files.js"
import {MediaSearch} from "./search/controller.js"
import themeCss from "../../../../../../theme.css.js"
import {Idx} from "../../../../../logic/parts/index.js"
import aiSearchCss from "./renderers/search/style.css.js"
import {createAiSearch} from "./renderers/search/renderer.js"
import {Strata} from "../../../../../../context/parts/strata.js"
import {type MediaItem} from "./views/media-item-preview/view.js"
import textSvg from "../../../../../icons/gravity-ui/text.svg.js"
import emptyMediaSvg from "../../../../../icons/empty-media.svg.js"
import transitionSvg from "../../../../../icons/transition.svg.js"
import folderSvg from "../../../../../icons/gravity-ui/folder.svg.js"
import type {EditorContext} from "../../../../../../context/context.js"
import {removeMediaModal} from "../../../../../logic/modals/media/remove.js"
import {transitionDropTargets} from "../edit/canvas/drop_targets/transition.js"
import {BrowserTab, DEFAULT_TEXT_DURATION, DEFAULT_TRANSITION_DURATION, MEDIA_GROUP, TEXT_PRESETS, TextPreset, TRANSITIONS} from "./constants.js"

dom.register(quayComponents, {soft: true})

export const BrowserTabPanel = shadow((context: EditorContext) => {
	useCss(themeCss, aiSearchCss, searchStyles, styleCss)

	const onError = (error: unknown) => {
		const message = error instanceof Error ? error.message : String(error)
		void context.toasts.show(message, "danger")
	}

	const cargo = context.controllers.cargo
	const render = useRender()
	useMount(() => disposer().schedule(
		cargo.projectLibrary.on.refresh.sub(() => render()),
		cargo.editorLibrary.on.refresh.sub(() => render()),
	))

	const mediaDrag = useOnce(() => new MediaDrag(cargo.editorLibrary, cargo.projectLibrary, onError))
	const currentFolder = (library: MediaLibrary) => library.trail.signal().at(-1) ?? library.config.root
	const projectDrop = mediaDrag.target(cargo.projectLibrary, () => currentFolder(cargo.projectLibrary))
	const allDrop = mediaDrag.target(cargo.editorLibrary, () => currentFolder(cargo.editorLibrary))
	const aiSearch = useOnce(() => new MediaSearch([cargo.projectLibrary, cargo.editorLibrary]))
	useMount(() => () => aiSearch.dispose())

	const previews = useOnce(() => createTransitionPreviews(context.driver.compositor.pixi.renderer))
	useMount(() => () => previews.dispose())

	const query = useSignal("")
	const activeTab = useSignal<BrowserTab>("media")
	const mediaScope = useSignal<"project" | "all">("project")
	const duration = useSignal(DEFAULT_TRANSITION_DURATION)

	const makeItem = (omni: O, format: Exclude<MediaFormat, "other">, media: Media) => {
		const label = media.datafile.filename
		switch (format) {
			case "video": return media.hasAudio
				? omni.clip(media, {label})
				: omni.video(media, {label})
			case "image": return omni.image(media, {label})
			case "audio": return omni.audio(media, {label})
		}
	}

	const addMedia = async(event: Event, item: MediaItem) => {
		event.preventDefault()
		event.stopPropagation()

		if (!item.isKind("file"))
			return
		const format = item.specimen.format
		if (format === "other")
			return

		const hash = item.specimen.hash!
		await cargo.projectLibrary.include(hash)
		const {specimen: {mime, label}} = item
		const media = await cargo.loadMedia({hash, mime, label})

		const added = context.session.appendItem(omni => makeItem(omni, format, media))
		if (!added)
			void context.toasts.show("This structure's rules do not allow that media type.", "warning")
	}

	const removeMedia = async(event: Event, item: MediaItem, library: MediaLibrary) => {
		event.preventDefault()
		event.stopPropagation()

		const files = getFiles(item)
		const {label} = item.specimen
		const folder = item.isKind("folder")
		const allMedia = library === cargo.editorLibrary
		const hashes = new Set(files.map(file => file.hash).filter(isHappy))

		let projects = 0
		let clips = 0

		if (allMedia && hashes.size) {
			for (const {state} of await Strata.loadProjects()) {
				const count = state.edit.present.timeline.items
					.filter(item => Idx.isMediaItem(item) && hashes.has(item.mediaHash)).length
				if (count)
					projects++
				clips += count
			}
		}

		if (!folder || files.length) {
			const confirmed = await context.modals.openModal(
				removeMediaModal(label, allMedia, clips, projects, folder ? files.length : undefined)
			)
			if (!confirmed)
				return
		}

		await library.delete(item)
		if (hashes.size && allMedia) {
			for (const hash of hashes)
				context.project.resources.delete(hash)
			await context.player.reload()
			context.session.canvas.scheduleDraw()
			for (const hash of hashes)
				await aiSearch.removeIndex(hash)
		}
	}

	useOnce(() => {
		setupMediaGroup({
			group: `${MEDIA_GROUP}-project`,
			library: cargo.projectLibrary,
			drag: mediaDrag,
			onAdd: addMedia,
			onRemove: (event, item) => removeMedia(event, item, cargo.projectLibrary),
			onError,
		})
		setupMediaGroup({
			group: `${MEDIA_GROUP}-all`,
			library: cargo.editorLibrary,
			drag: mediaDrag,
			onAdd: addMedia,
			onRemove: (event, item) => removeMedia(event, item, cargo.editorLibrary),
			onError,
		})
	})

	const setDuration = (event: InputEvent) => {
		const next = Number((event.target as HTMLInputElement).value)
		if (Number.isFinite(next))
			duration(next)
	}

	const dragTransition = (event: DragEvent, transition: Transition) => {
		const canvas = context.session.canvas
		canvas.dragDrop.start(event, {
			targets: transitionDropTargets(canvas),
			drop: ({targetId}) => context.session.applyTransitionAt(transition.name, duration(), targetId),
		})
	}

	const addTextPreset = (preset: TextPreset) => {
		const text = context.session.appendItem(omni => {
			const text = omni.text(preset.content, {
				duration: DEFAULT_TEXT_DURATION,
				label: preset.label,
				styles: preset.styles,
			})

			const [width, height] = context.strata.settings.state.resolution.split("x").map(Number)
			const [x, y] = preset.relativePosition ?? [0.5, 0.5]
			const bounds = CanvasTextMetrics.measureText(preset.content, new TextStyle(preset.styles))
			const spatial = omni.spatial(transform({
				position: [width * x - (preset.relativePosition ? 0 : bounds.width / 2), height * y - bounds.height / 2],
			}))
			omni.set<Item.Text>(text.id, {spatialId: spatial.id})
			return text
		})
		if (!text) {
			void context.toasts.show("This structure's rules do not allow text items.", "warning")
			return
		}
		const start = context.session.index.getItemLaneStart(text.id, context.session.$viewedItemId())
		context.session.seekPlayhead(start)
		context.session.viewport.revealTime(start)
	}

	const renderTabButton = (id: BrowserTab, label: string, icon: unknown) => html`
		<button class="browser-tab" ?data-active=${activeTab() === id}
			@click=${() => activeTab(id)}>
			${icon}
			<span>${label}</span>
		</button>
	`

	const renderAiSearch = createAiSearch(aiSearch)

	const renderMediaTools = (scope: "project" | "all", library: MediaLibrary) => html`
		<div class="media-toolbar">
			<div class="search-bar media-search" @focusin=${() => {
				if (mediaScope() === scope) return
				mediaScope(scope)
				aiSearch.select(library)
			}}>
				<input type="search" aria-label="Search media"
					placeholder=${aiSearch.enabled() && mediaScope() === scope ? "Describe your media…" : "Search media…"}
					.value=${library.searchText()}
					@input=${(event: InputEvent) => library.searchText((event.target as HTMLInputElement).value)}>
				${renderAiSearch(`media-ai-search-${scope}`)}
			</div>
			<quay-filter no-caret></quay-filter>
			<quay-sort no-caret></quay-sort>
		</div>
	`

	const renderMediaEmptyState = (library: MediaLibrary) => {
		const items = library.trail.currentFolder
		if (items.length === 0)
			return html`<div class="media-empty media-empty-icon">
				${emptyMediaSvg}
				<span>No media</span>
			</div>`
		if (!items.some(item => library.matches(item)))
			return html`<div class="media-empty">No media found</div>`
		return null
	}

	const renderMediaLibrary = (library: MediaLibrary) => html`
		<div class="media-library">
			<div class="folder-toolbar">
				${Breadcrumb(library, mediaDrag)}
				<sl-tooltip class="media-tooltip" content="New folder">
					<button class="new-folder" type="button" aria-label="New folder" @click=${() => {
						const folder = currentFolder(library)
						void library.addFolder(folder).catch(onError)
					}}><sl-icon name="folder-plus"></sl-icon></button>
				</sl-tooltip>
			</div>
			<quay-browser tiles-only></quay-browser>
			${renderMediaEmptyState(library)}
		</div>
	`

	const renderMedia = () => html`
		<div class="media-bin">
			<sl-tooltip class="media-tooltip" content="Click to browse files">
				<quay-dropzone group=${`${MEDIA_GROUP}-project`}></quay-dropzone>
			</sl-tooltip>
			<wa-details open summary="Project Bin" icon-placement="start" group=${`${MEDIA_GROUP}-project`}
				?data-drop-target=${projectDrop.hovering}
				@dragover=${projectDrop.dragover}
				@dragleave=${projectDrop.dragleave}
				@drop=${projectDrop.drop}>
				${renderMediaTools("project", cargo.projectLibrary)}
				${renderMediaLibrary(cargo.projectLibrary)}
			</wa-details>
			<wa-details summary="All Media" icon-placement="start" group=${`${MEDIA_GROUP}-all`}
				?data-drop-target=${allDrop.hovering}
				@dragover=${allDrop.dragover}
				@dragleave=${allDrop.dragleave}
				@drop=${allDrop.drop}>
				${renderMediaTools("all", cargo.editorLibrary)}
				${renderMediaLibrary(cargo.editorLibrary)}
			</wa-details>
		</div>
	`

	const renderTransitions = () => {
		const selected = context.session.index.getItemMaybe<Item.Transition>(context.session.$selectedItem())

		const term = query().trim().toLowerCase()
		const matches = TRANSITIONS.filter(transition => transition.label.toLowerCase().includes(term))

		return html`
			${renderSearch("Search transitions", query(), query)}
			<div class="browser-controls">
				<span>${matches.length} transitions</span>
				<label class="duration-control">
					<span>Duration</span>
					<input
						type="number"
						min="1"
						step="50"
						.value=${String(duration())}
						@input=${setDuration}
					/>
					<span>ms</span>
				</label>
			</div>

			<div class="transition-grid">
				${repeat(matches, transition => transition.name, transition => html`
					<button class="transition-card"
						draggable="true"
						?data-active=${selected?.name === transition?.name}
						title=${transition.label}
						@dragstart=${(event: DragEvent) => dragTransition(event, transition)}
						@dragend=${context.session.canvas.dragDrop.end}
						@click=${() => {
							if (!context.session.applyTransitionToSelection(transition.name, duration()))
								void context.toasts.show("Select a transition or a clip next to another clip in a sequence.", "warning")
						}}>
						${TransitionPreview(previews, transition)}
						<div class="transition-name">${transition.label}</div>
					</button>
				`)}
			</div>
		`
	}

	const renderTextPreview = ({content, styles, relativePosition}: TextPreset) => {
		const [x, y] = relativePosition ?? [0.5, 0.5]
		const lines = content.split("\n")
		const size = styles.fontSize / 3

		return svg`
			<svg class="text-preview" viewBox="0 0 160 90" aria-hidden="true">
				<text text-anchor=${relativePosition ? "start" : "middle"} dominant-baseline="central"
					font-size=${size} font-weight=${styles.fontWeight} font-family=${styles.fontFamily ?? "inherit"}
					fill=${styles.fill} stroke=${styles.stroke?.color ?? "none"} stroke-width=${(styles.stroke?.width ?? 0) / 3}
					paint-order="stroke">
					${lines.map((line, i) => svg`<tspan x=${x * 160} y=${y * 90 + (i - (lines.length - 1) / 2) * size * 1.2}>${line}</tspan>`)}
				</text>
			</svg>
		`
	}

	const renderText = () => html`
		<div class="browser-controls">Text presets</div>
		<div class="preset-grid">
			${TEXT_PRESETS.map(preset => html`
				<button class="preset-card"
					title=${preset.label}
					@click=${() => addTextPreset(preset)}>
					${renderTextPreview(preset)}
					<div class="transition-name">${preset.label}</div>
				</button>
			`)}
		</div>
	`

	const renderBody = () => {
		switch (activeTab()) {
			case "media": return renderMedia()
			case "transitions": return renderTransitions()
			case "text": return renderText()
		}
	}

	return html`
		<div class="browser">
			<div class="browser-header">
				<nav class="browser-tabs">
					${renderTabButton("media", "Media", folderSvg)}
					${renderTabButton("transitions", "Transitions", transitionSvg)}
					${renderTabButton("text", "Text", textSvg)}
				</nav>
			</div>

			<div class="browser-body" @dragover=${mediaDrag.autoScroll}>
				${renderBody()}
			</div>
		</div>
	`
})

