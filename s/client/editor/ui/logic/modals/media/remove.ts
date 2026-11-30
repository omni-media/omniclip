
import {html} from "lit"

import {confirmModal} from "../common/confirm.js"

export function removeMediaModal(label: string, allMedia: boolean, clips: number, projects: number, files?: number) {
	const folder = files !== undefined
	const subject = folder
		? html`This folder and its <strong>${files}</strong> ${files === 1 ? "file" : "files"}`
		: "This file"
	return confirmModal({
		title: folder ? "Remove folder?" : "Remove media?",
		content: html`
			<p>
				${subject} ${allMedia
					? "will be permanently deleted and removed from all project bins."
					: html`
						will be removed from the Project Bin.<br>
						${folder ? "The files" : "It"} will still be available in the All Media library.
					`}
			</p>
			<p style="color: var(--wa-color-text-quiet); font-size: 0.875em;">${label}</p>
			${clips ? html`
				<p>
					<strong>${clips}</strong> timeline ${clips === 1 ? "clip" : "clips"} across
					<strong>${projects}</strong> ${projects === 1 ? "project use" : "projects use"} ${folder ? "these files" : "this file"}.<br>
					${clips === 1 ? "It will" : "They will"} show as missing.
				</p>
			` : null}
		`,
		yes: "Remove",
		confirmVariant: "danger",
	})
}
