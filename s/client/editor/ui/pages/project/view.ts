
import {html} from "lit"

import {waitSelect} from "@e280/strata"
import {ErrorDisplay, shadow, useCss, useShadow, useSignal, useWait} from "@e280/sly"

import styleCss from "./style.css.js"
import loadingCss from "./loading.css.js"
import {EditorTour} from "./tour/view.js"
import {ProjectLoading} from "./loading.js"
import type {AppRouter} from "../router.js"
import {tourKey} from "./tour/constants.js"
import {TabBar} from "./tabbing/bar/view.js"
import themeCss from "../../../theme.css.js"
import type {TourGuide} from "./tour/types.js"
import {EditTab} from "./tabbing/tabs/edit/view.js"
import {projectTitle} from "../projects/constants.js"
import {AudioPanel} from "./tabbing/tabs/audio/view.js"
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

		const page = useShadow()
		const touring = useSignal(!localStorage.getItem(tourKey))
		const assistantOpen = useSignal(false)

		const title = context.strata.metadata.state.name || projectTitle(projectId)
		const manager = context.tabs

		const active = manager.activeTabId()

		const openSettings = async (section?: "mcp", renderGuide?: TourGuide) => {
			const settings = await context.modals.openModal(settingsModal(section, renderGuide))
			if(settings) {
				context.strata.settings.mutate(s => Object.assign(s, settings))
				void context.toasts.show("Project settings applied", "success")
			}
		}

		const openShortcuts = () => context.modals.openModal(shortcutsModal())

		return html`
			<div class="project-page">
				<header theme=topper>
					<span class="compact-title">${title}</span>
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
						<button class="tour-trigger" title="Editor tour" aria-label="Editor tour" @click=${() => {
							assistantOpen(false)
							touring(true)
						}}>
							<wa-icon name="circle-question"></wa-icon>
						</button>
						<wa-button @click=${() => assistantOpen(true)} aria-label="Ask AI" class="assistant" size="small">
							<span slot="start" class="assistant-mark" aria-hidden="true">✦</span>
							<span class="assistant-label">Ask AI</span>
						</wa-button>

						<div class="editor-actions">
							<wa-button @click=${() => openSettings()} aria-label="Settings" class="settings" size="small">
								<wa-icon slot="start" name="gear"></wa-icon>
								<span>Settings</span>
							</wa-button>
							<wa-button @click=${openShortcuts} aria-label="Shortcuts" class="shortcuts" size="small">
								<wa-icon slot="start" name="keyboard"></wa-icon>
								<span>Shortcuts</span>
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
							<div slot="start" class="panel browser-panel" ?data-active=${active === "browser"}>
								${BrowserTabPanel(context)}
							</div>

							<div
								slot="end"
								class="panel outliner-panel"
								?data-active=${active === "outliner"}
							>
								${OutlinerTab(context)}
							</div>
						</wa-split-panel>

						<wa-split-panel slot="end" class="right-split" primary="end" position-in-pixels="300">
							<wa-split-panel slot="start" orientation="vertical" class="center-split">
								<div
									slot="start"
									class="panel viewport-panel"
								>
									${TimelineViewport(context)}
								</div>

								<div
									slot="end"
									class="panel timeline-panel"
									?data-active=${active === "edit"}
								>
									${EditTab(context)}
								</div>
							</wa-split-panel>

							<wa-split-panel slot="end" orientation="vertical" primary="start" position-in-pixels="430">
								<div
									slot="start"
									class="panel inspector-panel"
									?data-active=${active === "inspector"}
								>
									${InspectorTab(context)}
								</div>

								<div slot="end" class="panel audio-panel" ?data-active=${active === "audio"}>
									${AudioPanel(context)}
								</div>
							</wa-split-panel>
						</wa-split-panel>
					</wa-split-panel>

					<div class="tab-bar">${TabBar(manager)}</div>
				</div>

				${context.modals.render()}
				${context.toasts.render()}
				${Assistant(context, assistantOpen)}
				${touring() ? EditorTour(page, context, () => touring(false), renderGuide => openSettings("mcp", renderGuide)) : null}
			</div>
	`
		},
	})
})

