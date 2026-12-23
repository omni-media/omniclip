
import {html} from 'lit'
import {hex} from '@e280/stz'
import {shadow, spinner, useCss, useName, useSignal, useWait} from '@e280/sly'

import styleCss from './style.css.js'
import type {AppRouter} from '../router.js'
import themeCss from '../../../theme.css.js'
import {ProjectGrid} from './renderers/grid.js'
import {FeaturedProject} from './renderers/featured.js'
import addSvg from '../../icons/gravity-ui/add.svg.js'
import {Strata} from '../../../context/parts/strata.js'
import {useProjectDrawer} from './parts/drawer.js'
import modalCss from '../../../context/parts/modal/modal.css.js'
import {loadProjectPreviews, sortLabels, SortMode, ViewMode, ProjectPreview} from './constants.js'

import "@awesome.me/webawesome/dist/components/icon/icon.js"

export const ProjectsPage = (router: AppRouter) => shadow(() => {
	useName('projects')
	useCss(themeCss, modalCss, styleCss)
	const search = useSignal('')
	const sort = useSignal<SortMode>('recent')
	const viewMode = useSignal<ViewMode>('grid')
	const projects = useWait(loadProjectPreviews)
	const refreshedProjects = useSignal<ProjectPreview[] | null>(null)

	const drawer = useProjectDrawer(async () => {
		refreshedProjects(await loadProjectPreviews())
	})

	const openProject = (id: string) => router.go.project(id)
	const createProject = async() => {
		const projectId = hex.random(16)
		await Strata.createProject(projectId)
		router.go.project(projectId)
	}

	const onSearch = (event: InputEvent) => search((event.target as HTMLInputElement).value)
	const onSortChange = (event: Event) => sort((event.target as HTMLSelectElement).value as SortMode)
	const showGrid = () => viewMode('grid')
	const showList = () => viewMode('list')

	return spinner(projects(), loadedProjects => {
		const projects = refreshedProjects() ?? loadedProjects
		const featuredProject = [...projects].sort((a, b) => b.editedRank - a.editedRank)[0]
		const filteredProjects = projects
			.filter(project => `${project.title} ${project.id}`.toLowerCase().includes(search().trim().toLowerCase()))
			.sort((a, b) => {
				switch (sort()) {
					case 'name':
						return a.title.localeCompare(b.title)
					case 'duration':
						return b.durationSeconds - a.durationSeconds
					default:
						return b.editedRank - a.editedRank
				}
			})

		return html`
			<div class="project-hub">
				<header class="topbar">
					<label class="search">
						<span></span>
						<input
							.value=${search()}
							@input=${onSearch}
							placeholder="Search projects..."
						/>
					</label>

					<div class="controls">
						<button class="topbar-button primary" aria-label="New project" type="button" @click=${createProject}>
							${addSvg}<span>New project</span>
						</button>
					</div>
				</header>

				<main class="hub-content">
					${featuredProject && !search().trim() ? FeaturedProject(featuredProject, openProject, drawer.openDetails) : null}

					<section class="project-library">
						<header class="section-header">
							<div class="section-heading">
								<h2>Your projects <small>${filteredProjects.length}</small></h2>
							</div>

							<div class="library-controls">
								<label class="sort">
									<span>Sort</span>
									<select
										.value=${sort()}
										@change=${onSortChange}
									>
										${Object.entries(sortLabels).map(([value, label]) => html`
											<option value=${value}>${label}</option>
										`)}
									</select>
								</label>

								<div class="view-toggle">
									<button title="Grid view" ?data-active=${viewMode() === 'grid'} @click=${showGrid}><wa-icon name="table-cells-large"></wa-icon></button>
									<button title="List view" ?data-active=${viewMode() === 'list'} @click=${showList}><wa-icon name="list"></wa-icon></button>
								</div>
							</div>
						</header>

						${filteredProjects.length
							? ProjectGrid(filteredProjects, openProject, drawer.openDetails, viewMode())
							: html`
								<section class="empty-state">
									<h2>${projects.length ? "No matching projects" : "No projects yet"}</h2>
									<p>${projects.length ? "Try another name or project ID." : "Create a project to start editing."}</p>
								</section>
							`}
					</section>

				</main>

				${drawer.render(projects, openProject)}
			</div>
	`})
})

