import {html} from "lit"

import {ProjectCover} from "./cover.js"
import {ProjectPreview} from "../constants.js"
import playSvg from "../../../icons/gravity-ui/play.svg.js"
import infoSvg from "../../../icons/gravity-ui/circle-info.svg.js"

export function FeaturedProject(
	project: ProjectPreview,
	openProject: (id: string) => void,
	openDetails: (event: Event, id: string) => void,
) {
	const onOpen = () => openProject(project.id)
	const onDetails = (event: Event) => openDetails(event, project.id)

	return html`
		<section class="featured-project">
			${ProjectCover(project.id)}
			<div class="featured-copy">
				<span class="eyebrow">Continue editing</span>
				<h1>${project.title}</h1>
				<p>${project.description}</p>

				<div class="featured-meta">
					<span>${project.duration}</span>
					<span>${project.resolution}</span>
					<span>${project.fps}</span>
					<span>${project.edited}</span>
				</div>

				<div class="featured-actions">
					<button class="hero-button primary" @click=${onOpen}>
						${playSvg}<span>Open project</span>
					</button>
					<button class="hero-button" @click=${onDetails}>
						${infoSvg}<span>Details</span>
					</button>
				</div>
			</div>
		</section>
	`
}
