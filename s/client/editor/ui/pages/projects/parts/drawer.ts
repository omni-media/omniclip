
import {html} from "lit"
import {useOnce, useSignal} from "@e280/sly"
import {attemptAsync, errorString} from "@e280/stz"

import type {ProjectPreview} from "../constants.js"
import {deleteProject, renameProject} from "../actions.js"
import {ProjectDetailsDrawer} from "../renderers/drawer.js"
import {ModalManager} from "../../../../context/parts/modal/modal.js"
import {confirmModal} from "../../../logic/modals/common/confirm.js"

export function useProjectDrawer(refresh: () => Promise<void>) {
	const modals = useOnce(() => new ModalManager(undefined))
	const busy = useSignal(false)

	const drawerProjectId = useSignal<string | null>(null)
	const editingName = useSignal(false)
	const actionError = useSignal('')
	const runAction = async (action: () => Promise<void>) => {
		if (busy()) return
		busy(true)
		actionError('')
		const result = await attemptAsync(async () => {
			await action()
			await refresh()
		})
		if (!result.ok)
			actionError(errorString(result.error, "Project action failed."))
		busy(false)
	}

	const remove = (project: ProjectPreview) => runAction(async () => {
		if (await modals.openModal(confirmModal({
			title: 'Delete project?',
			content: html`<p>Delete <strong>${project.title}</strong> permanently?</p><p>Media in All Media will remain available.</p>`,
			yes: 'Delete',
			no: 'Cancel',
			confirmVariant: 'danger',
		}))) {
			await deleteProject(project.id)
			drawerProjectId(null)
			editingName(false)
		}
	})

	const startRename = () => {
		actionError('')
		editingName(true)
	}
	const closeDetails = () => {
		if (busy()) return
		drawerProjectId(null)
		editingName(false)
		actionError('')
	}

	const openDetails = (event: Event, id: string) => {
		event.stopPropagation()
		if (!busy()) drawerProjectId(id)
	}

	const render = (projects: ProjectPreview[], openProject: (id: string) => void) => {
		const drawerProject = projects.find(project => project.id === drawerProjectId())
		const finishRename = (name: string) => {
			if (!editingName()) return
			editingName(false)
			if (drawerProject && name && name !== drawerProject.title)
				void runAction(() => renameProject(drawerProject.id, name))
		}
		const cancelRename = () => editingName(false)

		return html`
			${drawerProject ? ProjectDetailsDrawer(drawerProject, openProject, closeDetails, {
				busy: busy(),
				delete: () => remove(drawerProject),
				editing: editingName(),
				error: actionError(),
				start: startRename,
				finish: finishRename,
				cancel: cancelRename,
			}) : null}
			${modals.render()}
		`
	}

	return {openDetails, render}
}

