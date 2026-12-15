
import {html} from "lit"

import {waitSelect} from "@e280/strata"
import {ErrorDisplay, shadow, useCss, useSignal, useWait} from "@e280/sly"

import styleCss from "./style.css.js"
import loadingCss from "./loading.css.js"
import {ProjectLoading} from "./loading.js"
import type {AppRouter} from "../router.js"
import {TabBar} from "./tabbing/bar/view.js"
import themeCss from "../../../theme.css.js"
import {EditTab} from "./tabbing/tabs/edit/view.js"
import {titleFromId} from "../projects/constants.js"
import {AudioPanel} from "./tabbing/tabs/audio/view.js"
import {ExportTab} from "./tabbing/tabs/export/view.js"
import {ProjectNotFoundPage} from "./not-found/view.js"
import {Strata} from "../../../context/parts/strata.js"
import {EditorContext} from "../../../context/context.js"
import {Assistant} from "../../logic/assistant/ui/view.js"
import {OutlinerTab} from "./tabbing/tabs/outliner/view.js"
import {InspectorTab} from "./tabbing/tabs/inspector/view.js"
import {BrowserTabPanel} from "./tabbing/tabs/browser/view.js"
import {openExport} from "../../logic/modals/export/modal.js"
import modalCss from "../../../context/parts/modal/modal.css.js"
import {settingsModal} from "../../logic/modals/settings/modal.js"
import undoSvg from "../../icons/material-design-icons/undo.svg.js"
import redoSvg from "../../icons/material-design-icons/redo.svg.js"
import {shortcutsModal} from "../../logic/modals/shortcuts/modal.js"
import {TimelineViewport} from "./tabbing/tabs/edit/views/viewport/view.js"

import "@awesome.me/webawesome/dist/components/button/button.js"
import "@awesome.me/webawesome/dist/components/split-panel/split-panel.js"

export const ProjectPage = shadow((router: AppRouter, projectId: string) => {
	useCss(themeCss, modalCss, styleCss, loadingCss)

	const context = useWait(async() =>
		await Strata.hasProject(projectId)
			? EditorContext.setup(projectId)
			: null,
		context => context?.dispose()
	)
	return waitSelect(context(), {
		pending: ProjectLoading,
		err: ErrorDisplay,
		ok: context => {
		if (!context)
			return ProjectNotFoundPage(router, projectId)

		const assistantOpen = useSignal(false)

		const title = titleFromId(projectId)
		const manager = context.tabs

		const isEditTabActive = manager.activeTabId() === "edit"
		const isOutlinerTabActive = manager.activeTabId() === "outliner"
		const isInspectorTabActive = manager.activeTabId() === "inspector"
		const isExportTabActive = manager.activeTabId() === "export"

		const openSettings = async () => {
			const settings = await context.modals.openModal(settingsModal())
			if(settings) {
				context.strata.settings.mutate(s => Object.assign(s, settings))
				void context.toasts.show("Project settings applied", "success")
			}
		}

		const openShortcuts = () => context.modals.openModal(shortcutsModal())

		return html`
			<div class="project-page">
				<header theme=topper>
					<div class=tab-bar>
						${TabBar(manager)}
					</div>

					<div class="project-actions">
						<span class="project-title" title=${title}>${title}</span>
						<div class="spacer"></div>
						<button title="Undo" aria-label="Undo" @click=${context.undo} ?disabled=${context.strata.edit.undoable === 0}>
							${undoSvg}
						</button>
						<button title="Redo" aria-label="Redo" @click=${context.redo} ?disabled=${context.strata.edit.redoable === 0}>
							${redoSvg}
						</button>
					</div>

					<div class="right">
						<wa-button @click=${() => assistantOpen(true)} class="assistant" size="small">
							<span slot="start" class="assistant-mark" aria-hidden="true">✦</span>
							<span class="assistant-label">Ask AI</span>
						</wa-button>

						<div class="editor-actions">
							<wa-button @click=${openSettings} class="settings" size="small">
								<wa-icon slot="start" name="gear"></wa-icon>
								Settings
							</wa-button>
							<wa-button @click=${openShortcuts} class="shortcuts" size="small">
								<wa-icon slot="start" name="keyboard"></wa-icon>
								Shortcuts
							</wa-button>
							<div class="spacer"></div>
							<wa-button
								@click=${() => openExport(context, context.session.timelineFrom(context.session.$viewedItemId()))}
								class="export"
								size="small"
							>
								<wa-icon slot="start" name="download"></wa-icon>
								Export
							</wa-button>
						</div>
					</div>
				</header>

				<div class="layout-grid">
					<wa-split-panel class="main-split" primary="start" position-in-pixels="300">
						<wa-split-panel slot="start" orientation="vertical" class="left-split">
							<div slot="start" class="panel browser-panel">
								${BrowserTabPanel(context)}
							</div>

							<div
								slot="end"
								class="panel outliner-panel"
								?data-active=${isOutlinerTabActive}
							>
								${OutlinerTab(context)}
							</div>
						</wa-split-panel>

						<wa-split-panel slot="end" class="right-split" primary="end" position-in-pixels="300">
							<wa-split-panel slot="start" orientation="vertical" class="center-split">
								<div
									slot="start"
									class="panel viewport-panel"
									?data-active=${isEditTabActive}
								>
									${TimelineViewport(context)}
								</div>

								<div
									slot="end"
									class="panel timeline-panel"
									?data-active=${isEditTabActive}
								>
									${EditTab(context)}
								</div>
							</wa-split-panel>

							<wa-split-panel slot="end" orientation="vertical" primary="start" position-in-pixels="430">
								<div
									slot="start"
									class="panel inspector-panel"
									?data-active=${isInspectorTabActive}
								>
									${InspectorTab(context)}
								</div>

								<div slot="end" class="panel audio-panel">
									${AudioPanel(context)}
								</div>
							</wa-split-panel>
						</wa-split-panel>
					</wa-split-panel>

					<div
						class="panel export-panel"
						?data-active=${isExportTabActive}
					>
						${ExportTab(context)}
					</div>
				</div>

				${context.modals.render()}
				${context.toasts.render()}
				${Assistant(context, assistantOpen)}
			</div>
	`
		},
	})
})

