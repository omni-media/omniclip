import {html, svg} from "lit"

// Stable artwork for projects without a saved frame.
export function ProjectCover(id: string) {
	const seed = Array.from(id).reduce((n, char) => (n * 31 + char.charCodeAt(0)) >>> 0, 0)
	const hue = seed % 360
	const x = 70 + seed % 180
	return html`
		<svg class="cover" viewBox="0 0 320 180" aria-hidden="true" style="--hue: ${hue}">
			<circle cx=${x} cy="65" r="32" fill="#fff3d4" />
			${Array.from({length: 7}, (_, i) => {
				const y = 80 + i * 14
				const rise = Math.sin(seed + i * 0.6) * 55
				return svg`
					<path d="M0 ${y} Q80 ${y + rise} 160 ${y} T320 ${y - rise} V240 H0Z"
						fill="hsl(${hue + i * 5} 40% ${53 - i * 7}%)" />
				`
			})}
		</svg>
	`
}
