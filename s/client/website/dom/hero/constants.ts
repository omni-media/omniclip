
import {html} from "lit"

import sparklesSvg from "../../../editor/ui/icons/sparkles.svg.js"
import stackSvg from "../../../editor/ui/icons/gravity-ui/stack.svg.js"
import folderSvg from "../../../editor/ui/icons/gravity-ui/folder.svg.js"
import slidersSvg from "../../../editor/ui/icons/gravity-ui/sliders.svg.js"
import scissorsSvg from "../../../editor/ui/icons/gravity-ui/scissors.svg.js"
import keyboardSvg from "../../../editor/ui/icons/gravity-ui/keyboard.svg.js"

export const github = "https://github.com/omni-media/omniclip"
export const discord = "https://discord.gg/Nr8t9s5wSM"
export const starNumber = new Intl.NumberFormat("en", {notation: "compact", maximumFractionDigits: 1})

export const tools = [
	{
		name: "Media", icon: folderSvg, layout: "media",
		description: "Organize files in folders, filter by type or use local AI to search by sight and sound.",
		panels: [
			{image: "media", alt: "Project Bin with search, filters, Jupiter, Earthrise, Saturn and an audio file above All Media"},
		],
	},
	{
		name: "Timeline", icon: scissorsSvg, layout: "timeline",
		description: "Trim and split clips, layer titles over footage and mix music with the original audio.",
		panels: [
			{image: "timeline", alt: "A title layered over Earthrise.png with a selected audio waveform underneath"},
			{image: "playback", alt: "Title over Earth above the lunar horizon in the player"},
		],
	},
	{
		name: "Creative tools", icon: slidersSvg, layout: "creative",
		description: "Shape your edit with transitions, filters, animations, keyframes and text presets.",
		panels: [
			{image: "transitions", alt: "Transition previews and duration control"},
			{image: "effects", alt: "Filters and animation presets"},
			{image: "text", alt: "Text presets for titles, lower thirds and captions"},
		],
	},
	{
		name: "Voiceover", icon: html`<span class="voiceover-icon"></span>`, layout: "voiceover",
		description: "Record your own voice or turn a script into narration with AI.",
		panels: [
			{image: "recorder", alt: "Voiceover recording controls"},
			{image: "ai-voiceover", alt: "AI voiceover with a racing script, voice selection and speed controls"},
		],
	},
	{
		name: "Organization", icon: stackSvg, layout: "organization",
		description: "Tag your clips, nest them in groups and enforce rules on what each group accepts.",
		panels: [
			{image: "organization", alt: "Clips panel showing a title, Earthrise and music in a stack"},
			{image: "tags", alt: "Creating a Highlights tag"},
		],
	},
	{
		name: "Local AI", icon: sparklesSvg, layout: "local-ai",
		description: "Remove backgrounds and transcribe speech directly on your device.",
		panels: [
			{image: "local-ai", alt: "Subtitle settings with automatic language detection and Whisper Tiny selected"},
			{image: "background", alt: "Background removal with MODNet"},
		],
	},
	{
		name: "Shortcuts", icon: keyboardSvg, layout: "shortcuts",
		description: "Customize keyboard shortcuts to match your editing workflow.",
		panels: [
			{image: "shortcuts", alt: "Keyboard shortcuts for playback, undo, redo and splitting clips"},
			{image: "tools", alt: "Tool menu with keyboard shortcuts"},
		],
	},
]

