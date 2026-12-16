import {html, nothing} from "lit"
import {ShinyDrawer, DrawerControl} from "@e280/shiny"
import {shadowElement, useCss, useName, useOnce} from "@e280/sly"

import styleCss from "./style.css.js"
import themeCss from "../../theme.css.js"
import type {AppRouter} from "../pages/router.js"
import {cleanupStaleExports} from "../logic/modals/export/progress/cleanup.js"

import "@awesome.me/webawesome/dist/components/icon/icon.js"
import "@awesome.me/webawesome/dist/components/dialog/dialog.js"
import "@awesome.me/webawesome/dist/components/button/button.js"

export const EditorApp = (router: AppRouter) => shadowElement(() => {
	useName("editor-app")
	useCss(themeCss, styleCss)

	const drawer = useOnce(() => new DrawerControl())
	useOnce(() => { void cleanupStaleExports().catch(console.error) })

	function renderLink(icon: string, label: string, href: string, active: boolean) {
		return html`
			<a href=${href} aria-current=${active ? "page" : nothing} @click=${drawer.close}>
				<wa-icon name=${icon}></wa-icon>
				${label}
			</a>`
	}

	return ShinyDrawer.with({
		props: [{button: true, control: drawer}],
		attrs: {
			"data-editor": router.$hash().startsWith("project/"),
			"data-projects": router.$hash() === "projects",
		},
		children: html`
			<span slot="button" class="navigation-trigger" title="Open navigation">
			<span class="navigation-label">Open navigation</span>
			<span class="editor-menu-brand" aria-hidden="true">
				<picture>
					<source media="(max-width: 1023px)" srcset="/assets/logos/master/selected-symbol-white.svg" />
					<img src="/assets/logos/master/selected-horizontal-white.svg" alt="" />
				</picture>
				<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
			</span>
			</span>

			<nav>
				<h2>
					<img src="/assets/logos/master/selected-horizontal-white.svg" alt="Omniclip" />
					<button class="drawer-close" aria-label="Close navigation" @click=${drawer.close}>
						<wa-icon name="xmark"></wa-icon>
					</button>
				</h2>
				${renderLink("circle-info", "About", router.href.home(), router.$hash() === "")}
				${renderLink("user", "Account", router.href.account(), router.$hash() === "account")}
				${renderLink("folder-open", "Project List", router.href.projects(), router.$hash() === "projects")}
			</nav>

			<section slot=plate>
				${router.$content()}
			</section>
		`,
	})
})
