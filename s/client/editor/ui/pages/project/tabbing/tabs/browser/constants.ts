
import {TextStyleOptions} from "pixi.js"
import {transitions} from "@omnimedia/omnitool"

export type BrowserTab = "media" | "transitions" | "text"

export type TextPreset = {
	id: string
	label: string
	content: string
	styles: TextStyleOptions & {fill: string, fontSize: number, stroke?: {color: string, width: number}}
	relativePosition?: [x: number, y: number]
}

export const DEFAULT_TRANSITION_DURATION = 700
export const DEFAULT_TEXT_DURATION = 3000
export const MEDIA_GROUP = "omniclip-media"

export const TRANSITIONS = Object
	.values(transitions)
	.sort((a, b) => a.label.localeCompare(b.label))

export const TEXT_PRESETS: TextPreset[] = [
	{
		id: "basic",
		label: "Basic Title",
		content: "Title",
		styles: {fill: "#ffffff", fontSize: 64, fontWeight: "600"},
	},
	{
		id: "lower-third",
		label: "Lower Third",
		content: "Lower Third",
		styles: {fill: "#ffffff", fontSize: 42, fontWeight: "600"},
		relativePosition: [0.1, 0.75],
	},
	{
		id: "caption",
		label: "Caption",
		content: "Caption",
		styles: {fill: "#ffffff", fontSize: 36, fontWeight: "500"},
	},
	{
		id: "bold",
		label: "Bold Center",
		content: "Bold Title",
		styles: {fill: "#f5f5f5", fontSize: 78, fontWeight: "800"},
	},
	{
		id: "outlined",
		label: "Outlined Caption",
		content: "Caption",
		styles: {fill: "#ffffff", fontSize: 56, fontWeight: "800", stroke: {color: "#101010", width: 7}},
		relativePosition: [0.1, 0.83],
	},
	{
		id: "timestamp",
		label: "Time Stamp",
		content: "09:41 AM",
		styles: {fill: "#ffffff", fontFamily: "monospace", fontSize: 36, fontWeight: "500"},
		relativePosition: [0.08, 0.14],
	},
	{
		id: "watermark",
		label: "Watermark",
		content: "@channel",
		styles: {fill: "#ffffff99", fontSize: 30, fontWeight: "600"},
		relativePosition: [0.08, 0.88],
	},
	{
		id: "credits",
		label: "End Credits",
		content: "Edited by\nYour Name",
		styles: {fill: "#ffffff", fontSize: 42, fontWeight: "500", align: "center"},
	},
]
