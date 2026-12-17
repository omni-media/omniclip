
import {html} from "lit"
import {shadow, useCss, useName} from "@e280/sly"

import styleCss from "./style.css.js"
import {toolOptions} from "./tools.js"
import {AiVoiceover} from "./voiceover/ai/view.js"
import {VoiceRecorder} from "./voiceover/recorder/view.js"
import {formatTime} from "../../../../utils/format-time.js"
import themeCss from "../../../../../../../../theme.css.js"
import {Idx} from "../../../../../../../logic/parts/index.js"
import binSvg from "../../../../../../../icons/gravity-ui/bin.svg.js"
import playSvg from "../../../../../../../icons/gravity-ui/play.svg.js"
import stepForwardSvg from "../../../../../../../icons/step-forward.svg.js"
import {EditorContext} from "../../../../../../../../context/context.js"
import pauseSvg from "../../../../../../../icons/gravity-ui/pause.svg.js"
import scissorsSvg from "../../../../../../../icons/gravity-ui/scissors.svg.js"
import duplicateSvg from "../../../../../../../icons/gravity-ui/duplicate.svg.js"
import redoSvg from "../../../../../../../icons/material-design-icons/redo.svg.js"
import undoSvg from "../../../../../../../icons/material-design-icons/undo.svg.js"
import {formatShortcut} from "../../../../../../../logic/modals/shortcuts/utils.js"
import zoomInSvg from "../../../../../../../icons/material-design-icons/zoom-in.svg.js"
import zoomOutSvg from "../../../../../../../icons/material-design-icons/zoom-out.svg.js"

import "@awesome.me/webawesome/dist/components/slider/slider.js"
import "@awesome.me/webawesome/dist/components/dropdown/dropdown.js"
import "@awesome.me/webawesome/dist/components/dropdown-item/dropdown-item.js"

export const Toolbar = shadow((context: EditorContext) => {
	useName("timeline-toolbar")
	useCss(themeCss, styleCss)

	const session = context.session
	const selected = session.index.getItemMaybe(session.$selectedItem())
	const isClip = selected && Idx.isClip(selected.kind)
	const isPlaying = session.playback.$isPlaying()

	const rate = session.playback.$rate()
	const zoom = session.viewport.$zoom()

	const minZoom = session.viewport.minZoom
	const maxZoom = session.viewport.maxZoom
	const zoomPercent = Math.round(zoom * 100)

	const canZoomOut = zoom > minZoom
	const canZoomIn = zoom < maxZoom
	const activeTool = toolOptions.find(tool => tool.id === session.activeMode().id) ?? toolOptions[0]

	const shortcutLabel = (action: typeof toolOptions[number]["id"]) => {
		return formatShortcut(context.keybindings.getBinding(action))
	}

	const selectTool = ({detail}: CustomEvent) => {
		const selected = toolOptions.find(tool => tool.id === detail.item.value)
		if (selected && selected.id !== session.activeMode().id)
			session.setMode(selected.tool)
	}

	const handleReverse = () => {
		session.playback.shuttle(-1)
	}

	const handlePlayPause = () => {
		session.playback.toggle()
	}

	const handleForward = () => {
		session.playback.shuttle(1)
	}

	const handleSplit = () => {
		session.splitAtPlayhead()
	}

	const handleClipDelete = () => {
		session.deleteClip(session.$selectedItem())
	}

	const setZoom = (event: Event) => {
		const target = event.target as HTMLInputElement
		const zoom = +target.value
		session.viewport.setZoomAt(session.zoomAnchor(), zoom)
	}

	const adjustZoom = (delta: number) => {
		session.viewport.adjustZoomAt(session.zoomAnchor(), delta)
	}

	return html`
		<div class="toolbar">
			<div class="toolbar-section left">
				<div class="button-group">
					<wa-dropdown
						class="tool-picker editor-menu"
						placement="top-start"
						distance="8"
						@wa-select=${selectTool}
					>
						<button
							slot="trigger"
							class="tool-trigger"
							title="${activeTool.label} Tool (${shortcutLabel(activeTool.id)})"
							aria-label="Choose timeline tool; current tool is ${activeTool.label}"
						>
							<wa-icon name=${activeTool.icon}></wa-icon>
							<wa-icon class="tool-caret" name="chevron-down"></wa-icon>
						</button>

						<small>Timeline tools</small>
						${toolOptions.map(tool => html`
							<wa-dropdown-item
								value=${tool.id}
								?data-active=${tool.id === activeTool.id}
							>
								<wa-icon slot="icon" name=${tool.icon}></wa-icon>
								${tool.label}
								<kbd slot="details">${shortcutLabel(tool.id)}</kbd>
							</wa-dropdown-item>
						`)}
					</wa-dropdown>
				</div>
				<div class="button-group history">
					<button aria-label="Undo" @click=${context.undo} ?disabled=${context.strata.edit.undoable === 0}>
						${undoSvg}
					</button>
					<button aria-label="Redo" @click=${context.redo} ?disabled=${context.strata.edit.redoable === 0}>
						${redoSvg}
					</button>
				</div>
				<div class="button-group">
					<button
						?disabled=${!session.$selectedItem()}
						@click=${handleClipDelete}
						title="Delete Clip"
					>
						${binSvg}
					</button>
					<button
						?disabled=${!isClip}
						@click=${handleSplit}
						title="Split Clip (Cmd+B)"
					>
						${scissorsSvg}
					</button>
					<button
						?disabled=${!isClip}
						@click=${() => selected && session.duplicateClip(selected.id)}
						title="Duplicate Clip"
					>
						${duplicateSvg}
					</button>
				</div>
				<div class="button-group">
					${VoiceRecorder(context)}
					${AiVoiceover(context)}
				</div>
			</div>

			<div class="toolbar-section center">
				<div class="timecode">
					<span class="timecode-current" aria-label="Current time">
						${formatTime(session.$playhead(), {milliseconds: true})}
					</span>
					<span class="timecode-duration" aria-label="Total duration">
						/ ${formatTime(session.viewedDuration(), {milliseconds: true})}
					</span>
				</div>
				<div class="button-group transport-controls">
					<button
						class="transport-button reverse"
						@click=${handleReverse}
						title="Play Reverse (J)"
						?data-active=${isPlaying && rate < 0}
					>
						${stepForwardSvg}
						<span>${isPlaying && rate < 0 ? `${Math.abs(rate)}x` : ""}</span>
					</button>
					<button
						class="play-pause"
						@click=${handlePlayPause}
						title="Play/Pause (Space)"
					>
						${isPlaying ? pauseSvg : playSvg}
					</button>
					<button
						class="transport-button"
						@click=${handleForward}
						title="Play Forward (L)"
						?data-active=${isPlaying && rate > 0}
					>
						${stepForwardSvg}
						<span>${isPlaying && rate > 0 ? `${rate}x` : ""}</span>
					</button>
				</div>
			</div>

			<div class="toolbar-section right">
				<div class="zoom-controls">
					<button
						class="zoom-button" aria-label="Zoom out on timeline"
						@click=${() => adjustZoom(-0.1)}
						?disabled=${!canZoomOut}
					>
						${zoomOutSvg}
					</button>
					<wa-slider
						class="zoom-slider"
						min=${minZoom}
						max=${maxZoom}
						step="0.01"
						.value=${zoom}
						@input=${setZoom}
					></wa-slider>
					<button
						class="zoom-button" aria-label="Zoom in on timeline"
						@click=${() => adjustZoom(0.1)}
						?disabled=${!canZoomIn}
					>
						${zoomInSvg}
					</button>
					<span class="zoom-readout">${zoomPercent}%</span>
				</div>
			</div>
		</div>
	`
})

