import {html} from "lit"

import type {TourStep} from "./types.js"
import folderSvg from "../../../icons/gravity-ui/folder.svg.js"
import textSvg from "../../../icons/gravity-ui/text.svg.js"
import transitionSvg from "../../../icons/transition.svg.js"
import volumeSvg from "../../../icons/gravity-ui/volume.svg.js"
import speechSvg from "../../../icons/speech-to-text.svg.js"
import cleanSvg from "../../../icons/carbon-icons/clean.svg.js"
import binSvg from "../../../icons/gravity-ui/bin.svg.js"
import scissorsSvg from "../../../icons/gravity-ui/scissors.svg.js"
import duplicateSvg from "../../../icons/gravity-ui/duplicate.svg.js"

export const tourKey = "omniclip:editor-tour"

export const narration = {
	record: {
		icon: "microphone", title: "Record narration", target: "record-voiceover",
		body: html`Choose a microphone, then press <b>Record</b> to start at the playhead. Use <b>Mute timeline audio</b> to silence playback while recording.`,
	},
	ai: {
		icon: "wand-magic-sparkles", title: "AI voiceover", target: "ai-voiceover",
		body: html`With <b>Omniclip Pro</b>, enter a script, choose a voice and speed, then preview it. Generate speech at the playhead using credits.`,
	},
}

export const steps: TourStep[] = [
	{
		icon: "film", title: "Welcome to Omniclip",
		body: html`Omniclip is an <b>open-source video editor</b> that runs in your browser. Edit by hand, connect your own AI agent through <button class="inline-link" type="button">MCP</button>, or use <a href="#/account">Omniclip Pro</a> for built-in AI assistance.`,
	},
	{
		icon: "folder-open", title: "Add media, text and transitions", target: ".browser-panel", tab: "browser",
		body: html`In <b>${folderSvg} Media</b>, import a file and press <b>+</b> on its thumbnail to add it to the timeline. Click a <b>${textSvg} Text</b> preset to add a title. For a transition, select a clip next to another in a sequence, then click a preset in <b>${transitionSvg} Transitions</b>.`,
	},
	{
		icon: "scissors", title: "Editing tools", target: ".toolbar-section.left", tab: "edit",
		body: html`Select a clip and move the playhead where you want to cut. Use <b>${scissorsSvg} Split</b> to cut it, <b>${binSvg} Delete</b> to remove it or <b>${duplicateSvg} Duplicate</b> to make a copy.
			<span class="narration">Add narration with
				<button class="record" type="button" value="record"><wa-icon name="microphone"></wa-icon>Record</button>
				or <button class="ai" type="button" value="ai"><img src="/assets/ai-voiceover.svg" alt="">AI voiceover</button>.
			</span>`,
	},
	{
		icon: "arrow-pointer", title: "Switch timeline tools", target: ".tool-trigger", tab: "edit",
		body: html`Open the tool menu. With <b><wa-icon name="arrow-pointer"></wa-icon> Selection</b>, drag a clip edge to trim it. Use <b><wa-icon name="up-down-left-right"></wa-icon> Position</b> to move clips, <b><wa-icon name="scissors"></wa-icon> Blade</b> to cut, <b><wa-icon name="hand"></wa-icon> Hand</b> to pan or <b><wa-icon name="magnifying-glass-plus"></wa-icon> Zoom</b> to zoom in.`,
	},
	{
		icon: "sliders", title: "Adjust a clip", target: ".inspector-panel", tab: "inspector", inspectorTab: "properties",
		body: html`Select an item to see its <b>Properties</b>. Some controls are shared, such as <b><wa-icon name="up-down-left-right"></wa-icon> Transform</b>, while others depend on the kind of item selected.`,
	},
	{
		icon: "wand-magic-sparkles", title: "Add effects", target: ".inspector-panel", tab: "inspector", inspectorTab: "effects",
		body: html`Select a video or image and open <b>Effects</b>. Add a filter under <b><wa-icon name="sliders"></wa-icon> Filters</b>, then select it to adjust its settings. Under <b><wa-icon name="film"></wa-icon> Animations</b>, choose an entrance or exit effect and set its duration.`,
	},
	{
		icon: "closed-captioning", title: "Try the AI tab", target: ".inspector-panel", tab: "inspector", inspectorTab: "ai",
		body: html`Select a video or audio clip and open <b>AI</b>. Under <b>${speechSvg} Subtitles</b>, choose the language and generate captions. Select an image and use <b>${cleanSvg} Background</b> to remove its backdrop.`,
	},
	{
		icon: "tags", title: "Organize clips", target: ".outliner-panel", tab: "outliner",
		body: html`Create tags in <b><wa-icon name="tags"></wa-icon> Tags</b>, then select a clip and assign them in the inspector. Search by tag name in <b>Clips</b>, or give tags colors to make items easier to recognize.`,
	},
	{
		icon: "layer-group", title: "Organize with rules", target: ".inspector-panel", tab: "inspector", selectStructure: true,
		body: html`Stacks layer items, while sequences arrange them in order. Select one and choose <b>Assign a rule</b> to restrict which item types or tags it accepts.`,
	},
	{
		icon: "layer-group", title: "Create a group", target: ".timeline-panel", tab: "edit",
		body: html`Sequences play items in order. Stacks layer them together. Right-click an item and choose <b>Add to Sequence</b> or <b>Add to Stack</b> to group it.`,
	},
	{
		icon: "layer-group", title: "Work with groups", target: ".timeline-panel", tab: "edit",
		body: html`Each stack or sequence is basically its own little timeline. With the <b>Selection</b> tool, double-click an item to open it. Use the path above the timeline to go back.
			Use <b>Export</b> to export just the group you’re in.`,
	},
	{
		icon: "ellipsis", title: "Timeline item actions", target: ".timeline-panel", tab: "edit",
		body: html`Right-click an item to see its actions. To work with its whole stack or sequence, use the <b>Selection</b> tool and hold <b>Ctrl</b> while clicking the item. You can then right-click to see actions for the group. Choose <b>Export Container</b> to export that group.`,
	},
	{
		icon: "volume-high", title: "Balance the sound", target: ".audio-panel", tab: "audio",
		body: html`Adjust <b>${volumeSvg} Master</b> to change the volume of the whole edit. To change one clip, select it and adjust <b>Volume</b> in <b>Properties</b>.`,
	},
	{
		icon: "keyboard", title: "Make shortcuts yours", target: ".shortcuts",
		body: html`Open <b><wa-icon name="keyboard"></wa-icon> Shortcuts</b> to find an action and record your preferred keys. For example, search for <b>Split at Playhead</b> and set a shortcut.`,
	},
	{
		icon: "gear", title: "Project settings", target: ".settings",
		body: html`Open <b><wa-icon name="gear"></wa-icon> Settings</b> to change the resolution, aspect ratio or frame rate. You can also manage downloaded AI models or enable local MCP access.`,
	},
	{
		icon: "wand-magic-sparkles", title: "Ask AI", target: ".assistant",
		body: html`With <b>Omniclip Pro</b>, open <b>✦ Ask AI</b> and describe an edit or ask it to find a moment. It can inspect your video and audio to understand your footage.`,
	},
	{
		icon: "download", title: "Export your edit", target: ".export",
		body: html`Open <b><wa-icon name="download"></wa-icon> Export</b>, choose a format, codec and bit rate, then check the estimated size before exporting. Use <b><wa-icon name="circle-question"></wa-icon> Help</b> to replay this tour anytime.`,
	},
]

export const mcpStep = {
	icon: "plug", title: "Connect your AI agent", target: "#mcp",
	body: html`Turn on <b>Allow local MCP access</b>, then copy the setup command for your agent.`,
}
