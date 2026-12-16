
import {html} from "lit"

import {ProjectCover} from "./cover.js"
import {ProjectPreview} from "../constants.js"
import playSvg from "../../../icons/gravity-ui/play.svg.js"

export function ProjectDetailsDrawer(
	project: ProjectPreview,
	openProject: (id: string) => void,
	close: () => void
) {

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
			<aside class="details-drawer" @click=${(event: Event) => event.stopPropagation()}>
				<header>
					<h2>Project details</h2>
					<button class="close" aria-label="Close" title="Close" @click=${close}><wa-icon name="xmark"></wa-icon></button>
				</header>

				${ProjectCover(project.id)}

				<section class="drawer-summary">
					<h3>${project.title}</h3>
					<p>${project.description}</p>
				</section>

				<div class="drawer-stats">
					${DetailRow('Duration', project.duration)}
					${DetailRow('Resolution', project.resolution)}
					${DetailRow('Aspect ratio', project.aspectRatio)}
					${DetailRow('Frame rate', project.fps)}
					${DetailRow('Last edited', project.edited.replace(/^Edited /, ''))}
					${DetailRow('Project ID', project.id)}
				</div>

				<div class="drawer-tags">
					${project.tags.map(tag => html`<span>${tag}</span>`)}
				</div>

				<div class="drawer-actions">
					<button class="primary" @click=${() => openProject(project.id)}>${playSvg}<span>Open project</span></button>
					<button disabled title="Rename unavailable">Rename</button>
					<button disabled title="Export unavailable">Export</button>
					<button disabled title="Delete unavailable">Delete</button>
				</div>
			</aside>
		</div>
	`
}

