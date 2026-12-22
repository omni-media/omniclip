import type {TemplateResult} from "lit"
import type {Content} from "@e280/sly"
import type {TabKind} from "../../../logic/parts/tab-manager.js"

export type TourStep = {
	icon: string
	title: string
	body: TemplateResult
	target?: string
	tab?: TabKind
	selectStructure?: boolean
	inspectorTab?: "properties" | "effects" | "ai"
}

export type TourGuide = (root: ShadowRoot, close: () => void) => Content
