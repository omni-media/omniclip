
import {html} from "lit"
import {ref} from "lit/directives/ref.js"

import {ProjectCover} from "./cover.js"
import {ProjectPreview} from "../constants.js"
import playSvg from "../../../icons/gravity-ui/play.svg.js"
import binSvg from "../../../icons/gravity-ui/bin.svg.js"
import pencilSvg from "../../../icons/gravity-ui/pencil-square.svg.js"

function focusName(element?: Element) {
	if (element instanceof HTMLInputElement) {
		element.focus()
		element.select()
	}
}

export function ProjectDetailsDrawer(
	project: ProjectPreview,
	openProject: (id: string) => void,
	close: () => void,
	actions: {
		busy: boolean
		delete: () => void
		editing: boolean
		error: string
		start: () => void
		finish: (name: string) => void
		cancel: () => void
	}
) {

	const stopPropagation = (event: Event) => event.stopPropagation()
	const onNameBlur = (event: FocusEvent) => {
		actions.finish((event.target as HTMLInputElement).value.trim())
	}
	const onNameKeyDown = (event: KeyboardEvent) => {
		if (event.key === 'Escape') actions.cancel()
		if (event.key === 'Enter') (event.target as HTMLInputElement).blur()
	}
	const onOpen = () => openProject(project.id)

	function DetailRow(label: string, value: string) {
		return html`
			<div>
				<span>${label}</span>
				<strong>${value}</strong>
			</div>
		`
	}

	return html`
		<div class="drawer-layer" @click=${close}>
			<aside class="details-drawer" @click=${stopPropagation}>
				<header>
					<h2>Project details</h2>
					<button
						class="close"
						aria-label="Close"
						title="Close"
						@click=${close}
					>
						<wa-icon name="xmark"></wa-icon>
					</button>
				</header>

				${ProjectCover(project.id)}

				<section class="drawer-summary">
					<div class="drawer-name">
						${actions.editing ? html`
							<input
								aria-label="Project name"
								.value=${project.title}
								${ref(focusName)}
								@blur=${onNameBlur}
								@keydown=${onNameKeyDown}
							>
						` : html`
							<h3>${project.title}</h3>
							<button
								class="drawer-icon"
								?disabled=${actions.busy}
								aria-label="Rename project"
								title="Rename project"
								@click=${actions.start}
							>
								${pencilSvg}
							</button>
						`}
					</div>
					${actions.error ? html`
						<p class="rename-error" role="alert">${actions.error}</p>
					` : null}
					<div class="drawer-description">
						<p>${project.description}</p>
						<button
							class="drawer-icon delete"
							?disabled=${actions.busy}
							aria-label="Delete project"
							title="Delete project"
							@click=${actions.delete}
						>
							${binSvg}
						</button>
					</div>
				</section>

				<div class="drawer-stats">
					${DetailRow('Duration', project.duration)}
					${DetailRow('Resolution', project.resolution)}
					${DetailRow('Aspect ratio', project.aspectRatio)}
					${DetailRow('Frame rate', project.fps)}
					${DetailRow('Last edited', project.edited.replace(/^Edited /, ''))}
					${DetailRow('Project ID', project.id)}
				</div>

				<button
					class="hero-button primary drawer-open"
					?disabled=${actions.busy}
					@click=${onOpen}
				>
					${playSvg}
					<span>Open project</span>
				</button>
			</aside>
		</div>
	`
}

