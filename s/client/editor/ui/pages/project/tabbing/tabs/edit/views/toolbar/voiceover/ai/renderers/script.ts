
import {html} from "lit"

import type {AiVoiceoverController} from "../parts/voiceover.js"
import {emotions, sounds, SCRIPT_LIMIT} from "../parts/constants.js"

export function renderScript(controller: AiVoiceoverController, busy: boolean) {
	const {text} = controller
	const insertExpression = (event: CustomEvent<{item: HTMLElementTagNameMap["wa-dropdown-item"]}>) => {
		const dropdown = event.currentTarget as HTMLElement
		const textarea = dropdown.closest(".script-field")!.querySelector("textarea")!
		const tag = `[${event.detail.item.value}]`
		if (textarea.value.length + tag.length > textarea.maxLength) {
			controller.error(`The script is limited to ${SCRIPT_LIMIT.toLocaleString()} characters.`)
			return
		}
		textarea.setRangeText(tag, textarea.selectionStart, textarea.selectionStart, "end")
		controller.text(textarea.value)
		controller.error("")
		queueMicrotask(() => textarea.focus())
	}

	return html`
		<div class="script-field">
			<textarea placeholder="Type what the voice should say…"
				maxlength=${SCRIPT_LIMIT} aria-describedby="script-remaining"
				.value=${text()} ?disabled=${busy}
				@input=${(event: Event) => text((event.target as HTMLTextAreaElement).value)}></textarea>
			<span id="script-remaining" class="script-remaining">${SCRIPT_LIMIT - text().length} characters left</span>
			<wa-dropdown class="expressions" size="small" placement="bottom-start" @wa-select=${insertExpression}>
				<button id="voiceover-expression" slot="trigger" class="expression-trigger"
					type="button" aria-label="Add expression" ?disabled=${busy}>
					<wa-icon name="face-smile" variant="regular"></wa-icon>
				</button>
				<small>Select an expression to insert it at the cursor.</small>
				<small>Example: [crying]I miss you. [serious]Let’s continue.</small>
				<wa-divider></wa-divider>
				<small>Voice style · lasts until the next voice style</small>
				${emotions.map(tag => html`
					<wa-dropdown-item value=${tag}>${tag === "crying" ? "Crying voice" : tag}</wa-dropdown-item>
				`)}
				<wa-divider></wa-divider>
				<small>Sounds · play once</small>
				${sounds.map(tag => html`<wa-dropdown-item value=${tag}>${tag}</wa-dropdown-item>`)}
			</wa-dropdown>
			<wa-tooltip for="voiceover-expression" without-arrow>Add expression</wa-tooltip>
		</div>
	`
}

