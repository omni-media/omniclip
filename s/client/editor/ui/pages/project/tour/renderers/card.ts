import {html, nothing} from "lit"

import {steps} from "../constants.js"
import type {TourStep} from "../types.js"

type CardActions = {
	go: (next: number) => void
	finish: () => void
	onCardClick?: (event: Event) => void
	back?: () => void
}

export function renderCard(step: TourStep, index: number, actions: CardActions) {
	const {go, finish, onCardClick, back} = actions
	const last = index === steps.length - 1
	return html`
		<div class="spotlight" popover=${back ? "manual" : nothing} ?hidden=${!step.target}></div>
		<article @click=${onCardClick} popover="manual" role="dialog" aria-labelledby="title" ?data-welcome=${!step.target}>
			<header>
				<wa-icon name=${step.icon}></wa-icon>
				<div aria-live="polite">
					<small>Step ${index + 1} of ${steps.length}</small>
					<h2 id="title">${step.title}</h2>
				</div>
				<button aria-label="Close tour" @click=${finish}><wa-icon name="xmark"></wa-icon></button>
			</header>
			<p>${step.body}</p>
			<div class="progress">${steps.map((_, i) => html`<i ?data-current=${index === i}></i>`)}</div>
			<footer>
				<button aria-label="Previous step" ?disabled=${!index && !back} @click=${back ?? (() => go(index - 1))}>
					<wa-icon name="arrow-left"></wa-icon>
				</button>
				<button @click=${finish}>Skip tour</button>
				<button class="next" @click=${() => last ? finish() : go(index + 1)}>
					${last ? "Done" : "Next"}
				</button>
			</footer>
		</article>
	`
}
