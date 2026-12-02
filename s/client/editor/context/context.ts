import {microbounce} from "@e280/stz"

import {ms, Kind, type TimelineFile} from "@omnimedia/omnitool"
import type {AssistantContext} from "@omnimedia/omniso/assistant/types"

import {Idx} from "../ui/logic/parts/index.js"
import {prepareViews} from "../ui/views/views.js"
import {McpController} from "./controllers/mcp.js"
import {ModalManager} from "./parts/modal/modal.js"
import {Requirements, setupRequirements} from "./parts/requirements.js"

export class EditorContext {
	static async setup(projectId: string) {
		const requirements = await setupRequirements(projectId)
		return new this(requirements)
	}

	views = prepareViews(this)
	modals = new ModalManager(this)
	mcp = new McpController(this)

	#stopPlaybackTick
	#stopEditSync
	#stopMediaSync
	#disposed = false

	constructor(private requirements: Requirements) {
		this.strata.syncOutliner()
		this.#stopMediaSync = this.controllers.cargo.editorLibrary.fileAdded.sub(({hash}) =>
			this.#restoreMedia(hash).catch(error => {
				console.error("Failed to restore media", error)
				void this.toasts.show("Could not restore the missing media to the timeline.", "danger")
			})
		)

		this.#stopPlaybackTick = requirements.controllers.player.playback.onTick.on(() => {
			this.session.$playhead(ms(requirements.controllers.player.currentTime))
		})

		this.#stopEditSync = this.strata.edit.lens(s => s).on(microbounce(async state => {
			this.strata.syncOutliner()
			this.assistant.bumpRevision()
			await this.controllers.player.update(state.timeline)
			this.session.stage.refresh()
		}))

	}

	async #restoreMedia(hash: string) {
		const {items} = this.strata.timeline.state
		if (this.project.resources.get(hash)) return
		if (!items.some(item => Idx.isMediaItem(item) && item.mediaHash === hash)) return
		const {cargo} = this.controllers
		await cargo.resolveMedia(hash)
		if (this.#disposed) return
		this.session.canvas.scheduleDraw()
		await this.player.reload()
	}

	get session() { return this.requirements.session }
	get toasts() { return this.requirements.toasts }
	get strata() { return this.requirements.strata }
	get controllers() { return this.requirements.controllers }
	get assistant() {return this.controllers.assistant}
	get project() { return this.requirements.project }
	get driver() { return this.requirements.driver }
	get tabs() {return this.requirements.tabs}
	get player() {return this.controllers.player}
	get keybindings() {return this.requirements.keybindings}

	getAssistantContext(): AssistantContext {
		const timeline = this.session.timeline.state as TimelineFile
		const hashes = new Set(timeline.items.flatMap(item => "mediaHash" in item ? [item.mediaHash] : []))
		return {
			timeline,
			projectId: this.strata.projectId,
			settings: {...this.strata.settings.state},
			timelineRevision: this.assistant.revision,
			playhead: this.session.$playhead(),
			viewedItemId: this.session.$viewedItemId(),
			selectedItemId: this.session.$selectedItem(),
			media: Array.from(hashes).flatMap(mediaHash => {
				const resource = this.project.resources.get(mediaHash)
				return resource ? [{mediaHash, filename: resource.filename, type: resource.blob.type, duration: resource.duration}] : []
			}),
			kinds: Object.fromEntries(
				Object.entries(Kind).filter((entry): entry is [string, number] => typeof entry[1] === "number")
			)
		}
	}

	dispose = () => {
		this.#disposed = true
		this.#stopMediaSync()
		this.mcp.dispose()
		this.#stopPlaybackTick()
		this.#stopEditSync()
		this.strata.dispose()
		this.controllers.cargo.dispose()
		this.requirements.keybindings.dispose()
	}

	redo = async() => {
		await this.session.redo()
	}

	undo = async() => {
		await this.session.undo()
	}
}

