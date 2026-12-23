
import {html} from "lit"

import {ProjectCover} from "./cover.js"
import {ProjectPreview} from "../constants.js"

export function ProjectCard(
	project: ProjectPreview,
	openProject: (id: string) => void,
	openDetails: (event: Event, id: string) => void
) {
	const onOpen = () => openProject(project.id)
	const onDetails = (event: Event) => openDetails(event, project.id)

	return html`
		<article class="project-card" @click=${onOpen}>
			<div class="thumbnail">
				${ProjectCover(project.id)}
				<span class="duration">${project.duration}</span>
				<button class="overflow" title="Project details" @click=${onDetails}><wa-icon name="ellipsis"></wa-icon></button>
			</div>

			<div class="project-body">
				<div class="project-title">
					<h2><button class="open-card" title=${project.title}>${project.title}</button></h2>
				</div>

				<div class="metadata">
					<span>${project.resolution}</span>
					<span>${project.aspectRatio}</span>
					<span>${project.fps}</span>
				</div>

				<div class="edited">${project.edited}</div>
			</div>
		</article>
	`
}

