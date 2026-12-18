import {html} from "lit"

import type {TourStep} from "./types.js"
import folderSvg from "../../../icons/gravity-ui/folder.svg.js"
import textSvg from "../../../icons/gravity-ui/text.svg.js"
import transitionSvg from "../../../icons/transition.svg.js"
import volumeSvg from "../../../icons/gravity-ui/volume.svg.js"
import keyframesSvg from "../../../icons/keyframes.svg.js"
import speechSvg from "../../../icons/speech-to-text.svg.js"
import cleanSvg from "../../../icons/carbon-icons/clean.svg.js"
import binSvg from "../../../icons/gravity-ui/bin.svg.js"
import scissorsSvg from "../../../icons/gravity-ui/scissors.svg.js"
import duplicateSvg from "../../../icons/gravity-ui/duplicate.svg.js"

export const tourKey = "omniclip:editor-tour"

export const narration = {
	record: {
		icon: "microphone", title: "Record narration", target: "record-voiceover",
		body: html`Choose a microphone and press <b>Record</b> to start at the playhead. Turn on <b>Mute timeline audio</b> to silence playback while you record.`,
	},
	ai: {
		icon: "wand-magic-sparkles", title: "AI voiceover", target: "ai-voiceover",
		body: html`With <b>Omniclip Pro</b>, enter a script, choose a voice and set the speed. Preview the voice before generating speech at the playhead. Generation uses credits.`,
	},
}

export const steps: TourStep[] = [
	{
		icon: "film", title: "Welcome to Omniclip",
		body: html`Omniclip is an <b>open-source video editor</b> that runs in your browser. Edit by hand, connect your own AI agent through <button class="inline-link" type="button">MCP</button>, or use <a href="#/account">Omniclip Pro</a> for built-in AI assistance.`,
	},
	{
		icon: "folder-open", title: "Add media, text and transitions", target: ".browser-panel", tab: "browser",
		body: html`In <b>${folderSvg} Media</b>, import a file and press <b>+</b> on its thumbnail. Pick a <b>${textSvg} Text</b> preset to add a title. Select a clip beside another in a sequence, then pick an effect in <b>${transitionSvg} Transitions</b>.`,
	},
	{
		icon: "scissors", title: "Editing tools", target: ".toolbar-section.left", tab: "edit",
		body: html`Select a clip and position the playhead. Use <b>${scissorsSvg} Split</b> to cut, <b>${binSvg} Delete</b> to remove or <b>${duplicateSvg} Duplicate</b> to copy.
			<span class="narration">Add narration with
				<button class="record" type="button" value="record"><wa-icon name="microphone"></wa-icon>Record</button>
				or <button class="ai" type="button" value="ai"><img src="/assets/ai-voiceover.svg" alt="">AI voiceover</button>.
			</span>`,
	},
	{
		icon: "arrow-pointer", title: "Switch timeline tools", target: ".tool-trigger", tab: "edit",
		body: html`Open the tool menu on the left. Drag an edge with <b><wa-icon name="arrow-pointer"></wa-icon> Selection</b> to trim, move clips with <b><wa-icon name="up-down-left-right"></wa-icon> Position</b> or cut with <b><wa-icon name="scissors"></wa-icon> Blade</b>. Use <b><wa-icon name="hand"></wa-icon> Hand</b> to pan and <b><wa-icon name="magnifying-glass-plus"></wa-icon> Zoom</b> for precision.`,
	},
	{
		icon: "sliders", title: "Adjust a clip", target: ".inspector-panel", tab: "inspector",
		body: html`<b>Properties</b> follows your selection. Use <b><wa-icon name="crop-simple"></wa-icon> Crop</b> to trim the frame or set <b>${keyframesSvg} keyframes</b> at two times to animate its position. Select text to edit the words, font, fill, stroke and shadow.`,
	},
	{
		icon: "wand-magic-sparkles", title: "Add effects", target: ".inspector-panel", tab: "inspector",
		body: html`Select a video or image and open <b>Effects</b>. Under <b><wa-icon name="sliders"></wa-icon> Filters</b>, add a filter and select it to adjust its settings. Under <b><wa-icon name="film"></wa-icon> Animations</b>, try a fade in and set its duration.`,
	},
	{
		icon: "closed-captioning", title: "Try the AI tab", target: ".inspector-panel", tab: "inspector",
		body: html`Open <b>AI</b> on a video or audio clip. Under <b>${speechSvg} Subtitles</b>, choose the language and generate captions. For images, use <b>${cleanSvg} Background</b> to remove the backdrop.`,
	},
	{
		icon: "tags", title: "Organize clips", target: ".outliner-panel", tab: "outliner",
		body: html`Find an item in <b>Clips</b>. Create “Highlights” in <b><wa-icon name="tags"></wa-icon> Tags</b> and assign it in the inspector. Select a stack or sequence and choose <b>Assign a rule</b> to limit tags or clip types.`,
	},
	{
		icon: "volume-high", title: "Balance the sound", target: ".audio-panel", tab: "audio",
		body: html`Play the edit and adjust <b>${volumeSvg} Master</b> for the whole mix. For one loud clip, lower its volume in <b>Properties</b>. Use <b>Record</b> below the preview to add narration.`,
	},
	{
		icon: "keyboard", title: "Make shortcuts yours", target: ".shortcuts",
		body: html`Open <b><wa-icon name="keyboard"></wa-icon> Shortcuts</b> to find an action and record your preferred keys. Try setting a shortcut for <b>Split at Playhead</b>.`,
	},
	{
		icon: "gear", title: "Set up your sequence", target: ".settings",
		body: html`Choose your resolution, aspect ratio and frame rate in <b><wa-icon name="gear"></wa-icon> Settings</b>. You can also manage downloaded AI models and connect a local agent through MCP.`,
	},
	{
		icon: "download", title: "Export your edit", target: ".export",
		body: html`Choose a format, codec and bit rate in <b><wa-icon name="download"></wa-icon> Export</b>. Check the estimated size before saving. Use <b><wa-icon name="circle-question"></wa-icon> Help</b> to replay this tour anytime.`,
	},
]

export const mcpStep = {
	icon: "plug", title: "Connect your AI agent", target: "#mcp",
	body: html`Turn on <b>Allow local MCP access</b>, then copy the setup command for your agent.`,
}
