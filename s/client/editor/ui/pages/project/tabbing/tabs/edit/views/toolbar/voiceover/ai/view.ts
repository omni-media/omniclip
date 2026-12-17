
import {html} from "lit"
import {shadow, useCss, useMount, useName, useOnce, useShadow} from "@e280/sly"

import styleCss from "./style.css.js"
import voiceoverCss from "../style.css.js"
import {renderAiVoiceover} from "./renderers/body.js"
import {AiVoiceoverController} from "./parts/voiceover.js"
import themeCss from "../../../../../../../../../../theme.css.js"
import {$auth} from "../../../../../../../../../logic/api/api.js"
import sliderCss from "../../../../../../../../../css/slider.css.js"
import {cloudStore} from "../../../../../../../../../logic/api/store.js"
import type {EditorContext} from "../../../../../../../../../../context/context.js"

import "@awesome.me/webawesome/dist/components/button/button.js"
import "@awesome.me/webawesome/dist/components/option/option.js"
import "@awesome.me/webawesome/dist/components/select/select.js"
import "@awesome.me/webawesome/dist/components/slider/slider.js"
import "@awesome.me/webawesome/dist/components/popover/popover.js"
import "@awesome.me/webawesome/dist/components/divider/divider.js"
import "@awesome.me/webawesome/dist/components/tooltip/tooltip.js"
import "@awesome.me/webawesome/dist/components/dropdown/dropdown.js"
import "@awesome.me/webawesome/dist/components/dropdown-item/dropdown-item.js"


export const AiVoiceover = shadow((context: EditorContext) => {
	useName("ai-voiceover")
	useCss(themeCss, sliderCss, voiceoverCss, styleCss)
	const root = useShadow()
	const controller = useOnce(() => new AiVoiceoverController(context, () => { void root.querySelector("wa-popover")?.hide() }))
	useMount(() => () => controller.dispose())

	const onHide = (event: Event) => {
		if (event.target !== event.currentTarget) return
		if (controller.phase() !== "idle") return event.preventDefault()
		controller.reset()
	}
	const onShow = (event: Event) => {
		if (event.target === event.currentTarget)
			void cloudStore.refreshBalance()
	}

	return html`
		<button id="ai-voiceover" class="trigger" title="AI voiceover" aria-label="AI voiceover">
			<img src="/assets/ai-voiceover.svg" alt="" width="14" height="14" />
			<span>AI voiceover</span>
		</button>
		<wa-popover for="ai-voiceover" placement="top-start" without-arrow
			@wa-show=${onShow} @wa-hide=${onHide}>
			<h3>AI voiceover</h3>
			${renderAiVoiceover(controller, context, !!$auth().data)}
		</wa-popover>
	`
})

