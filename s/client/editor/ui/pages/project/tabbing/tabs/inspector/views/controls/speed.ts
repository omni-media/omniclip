
import {html} from "lit"
import {Kind, type Item} from "@omnimedia/omnitool"

import "@awesome.me/webawesome/dist/components/switch/switch.js"
import "@awesome.me/webawesome/dist/components/number-input/number-input.js"
import type {EditorContext} from "../../../../../../../../context/context.js"

export function SpeedControls(context: EditorContext, item: Item.Video | Item.Audio | Item.Clip) {
	const setSpeed = (event: Event) => {
		const input = event.target as HTMLInputElement
		const speed = Number(input.value)
		if (!Number.isFinite(speed) || speed < 0.1 || speed > 8) {
			input.value = String(item.speed.rate)
			return
		}
		const ratio = item.speed.rate / speed
		context.session.edit(o => {
			o.set(item.id, {speed: {...item.speed, rate: speed}, duration: item.duration * ratio})
			for (const caption of o.timeline.items) {
				if (caption.kind === Kind.Caption && caption.itemId === item.id)
					o.set<Item.Caption>(caption.id, {duration: caption.duration * ratio})
			}
		})
	}
	return html`<div class="visual-properties">
		<wa-details open icon-placement="start">
			<span slot="summary">Speed</span>
			<div class="speed-controls">
			<span class="speed-label">Rate</span>
			<wa-number-input aria-label="Playback speed" size="small" min="0.1" max="8" step="0.1"
				.value=${String(item.speed.rate)} @change=${setSpeed}>
				<span slot="suffix">×</span>
			</wa-number-input>
			${item.kind !== Kind.Video ? html`
				<label class="speed-pitch">
					Keep pitch
					<wa-switch size="small" aria-label="Keep pitch" .checked=${item.speed.preservePitch}
						@change=${(event: Event) => context.session.edit(o => o.set(item.id, {
							speed: {...item.speed, preservePitch: (event.currentTarget as HTMLInputElement).checked}
						}))}></wa-switch>
				</label>
			` : null}
			</div>
		</wa-details>
	</div>`
}

