
import {html} from "lit"
import type {TimelineFile} from "@omnimedia/omnitool"
import {shadow, useCss, useMount, useOnce, useSignal} from "@e280/sly"

import styleCss from "../style.css.js"
import {ExportResult} from "../constants.js"
import themeCss from "../../../../../theme.css.js"
import {ExportProgress, renderExportProgress} from "./render.js"
import modalCss from "../../../../../context/parts/modal/modal.css.js"
import {ModalDefinition} from "../../../../../context/parts/modal/types.js"
import {copyFrame, createFileSaver, toOmnitoolExportConfig} from "./utils.js"

import "@awesome.me/webawesome/dist/components/button/button.js"
import "@awesome.me/webawesome/dist/components/icon/icon.js"

export const exportProgressModal = (
	settings: ExportResult,
	timeline: TimelineFile,
): ModalDefinition<boolean> => ({
	label: html`
		<div class="panel-title">
			<wa-icon name="download"></wa-icon>
			<span>Export</span>
		</div>
	`,

	render: (ctx, modal) => shadow(() => {
		useCss(themeCss, modalCss, styleCss)

		const progress = useSignal<ExportProgress>({phase: "rendering"})
		const canvas = useOnce(() => document.createElement("canvas"))
		const file = useOnce(() => createFileSaver(`export.${settings.format}`))

		let aborted = false
		let exporting = true
		const exportVideo = async () => {
			try {
				const handle = await file.open()
				if (aborted) return

				const writable = await handle.createWritable()
				if (aborted) {
					await writable.abort()
					return
				}
				ctx.session.$selectedItem(null)
				const {readable, done} = await ctx.project.render(
					timeline,
					{
						config: toOmnitoolExportConfig(
							settings,
							ctx.strata.settings.state.timebase,
							ctx.strata.settings.state,
						),
						onProgress: render => {
							if (aborted)
								throw new Error("Export cancelled.")
							if (progress().phase !== "rendering")
								return

							progress({phase: "rendering", render})
							copyFrame(ctx.controllers.player.canvas, canvas)
						},
					},
				)

				if (aborted) return
				await Promise.all([readable.pipeTo(writable), done])
				if (aborted) return

				const download = await file.download()
				progress({phase: "complete", download})
			}
			catch (error) {
				if (!aborted)
					progress({
						phase: "error",
						error: error instanceof Error ? error.message : "Export failed.",
					})
			}
			finally {
				exporting = false
				if (aborted || progress().phase === "error") file.cleanup()
			}
		}

		useMount(() => {
			exportVideo()
			return () => {
				aborted = true
				if (!exporting) file.dispose()
			}
		})

		return renderExportProgress(
			progress(),
			canvas,
			() => modal.resolve(progress().phase === "complete"),
			file.onDownload,
		)
	})()
})

