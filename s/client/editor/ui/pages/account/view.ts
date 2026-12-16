
import {html} from "lit"
import {shadow, useCss, useName} from "@e280/sly"

import styleCss from "./style.css.js"
import {renderBilling} from "./billing.js"
import {useCloudAccess} from "./access.js"
import themeCss from "../../../theme.css.js"
import {useAccountActions} from "./actions.js"

export const AccountPage = shadow(() => {
	useName("account")
	useCss(themeCss, styleCss)

	const {auth: state, billing} = useCloudAccess()
	const user = state.data?.user
	const name = user?.name?.trim()
	const {busy, error, manageBilling, submit} = useAccountActions(!!user)
	const oauthError = new URLSearchParams(location.search).has("error")

	const renderSession = () => {
		if (state.isPending)
			return html`<p role="status">Checking your session…</p>`

		if (user) return html`
			<section class="identity" aria-label="Signed-in account">
				<span class="avatar" aria-hidden="true">${(name || user.email).split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase()}</span>
				<div>
					<strong>${name || "Signed in as"}</strong>
					<p>${user.email}</p>
				</div>
				<button class="quiet" type="button" ?disabled=${busy()} @click=${submit}>Sign out</button>
			</section>
		`
		return html`
			<img src="/assets/logos/master/selected-symbol-white.svg" alt="" width="50" height="31" />
			<h1>Sign in to Omniclip</h1>
			<p>Access cloud AI and manage your subscription.</p>
			<button class="primary" type="button" ?disabled=${busy()} @click=${submit}>
				<img src="/assets/logos/google-sign-in.svg" alt="" width="40" height="40" />
				${busy() ? "Please wait…" : "Continue with Google"}
			</button>
		`
	}

	const message = error()
		|| (billing.error && "Could not load your subscription. Please refresh to retry.")
		|| (state.error && "Could not check your session. Please refresh to retry.")
		|| (oauthError && "Google sign-in was not completed. Please try again.")

	return html`
		<main class=${user ? "" : "sign-in"}>
			<div class="account-page">
				<header class="page-heading">
					<a href="#/projects">← Back to projects</a>
					${user ? html`<h1>Your account</h1>` : null}
				</header>
				${user ? renderSession() : html`<section class="sign-in-card">${renderSession()}</section>`}
				${user ? renderBilling({billing, busy: busy(), manageBilling}) : null}
				${message ? html`<p class="error" role="alert">${message}</p>` : null}
			</div>
		</main>
	`
})

