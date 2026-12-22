
import {html} from "lit"
import type {ExportProgress as RenderProgress} from "@omnimedia/omnitool"

export type ExportProgress = {
	phase: "rendering" | "saving" | "complete" | "error"
	render?: RenderProgress
	error?: string
	download?: {url: string, filename: string}
}

export function renderExportProgress(
	progress: ExportProgress,
	canvas: HTMLCanvasElement,
	onClose: () => void,
	onDownload: () => void,
) {
	const complete = progress.phase === "complete"
	const error = progress.phase === "error"
	const percent = complete || progress.phase === "saving" ? 100 : Math.round((progress.render?.ratio ?? 0) * 100)

	const label = complete
		? "Export complete"
		: error
			? "Export failed"
			: progress.phase === "saving"
				? "Saving file…"
				: "Rendering video…"

	return html`
		<div class="export-progress">
			<div class="export-progress-canvas-wrapper">
				${canvas}
			</div>

			<div class="export-progress-details" data-phase=${progress.phase}>
				<div class="export-progress-status" role="status">
					<span class="export-progress-icon" aria-hidden="true">
						<wa-icon name=${complete ? "check" : error ? "exclamation" : "film"}></wa-icon>
					</span>
					<div class="export-progress-summary">
						<strong>${label}</strong>
						${complete ? html`<p>Your video is ready.</p>` : null}
					</div>
					${!complete && !error ? html`<span class="export-progress-percent">${percent}%</span>` : null}
				</div>
				${error
					? html`<p class="export-progress-error">${progress.error}</p>`
					: !complete ? html`
						<div class="export-progress-track" role="progressbar" aria-label="Export progress" aria-valuenow=${percent} aria-valuemin="0" aria-valuemax="100">
							<div class="export-progress-fill" style="width: ${percent}%"></div>
						</div>
					` : null}
			</div>
			<div class="export-progress-actions">
				${progress.download ? html`
					<a class="export-progress-download" href=${progress.download.url} download=${progress.download.filename} @click=${onDownload}>
						<wa-icon name="download"></wa-icon>Download video
					</a>
				` : null}
				<wa-button
					class="export-progress-close ${!progress.download && (complete || error) ? "primary" : ""}"
					variant="neutral"
					?disabled=${!complete && !error}
					@click=${onClose}
				>
					${complete || error ? "Close" : "Exporting…"}
				</wa-button>
			</div>
		</div>
	`
}

