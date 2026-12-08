
import {signal} from "@e280/strata"
import {attemptAsync} from "@e280/stz"
import type {BillingStatus} from "@omnimedia/omniso/billing"

import {$auth, billingClient} from "./api.js"

type CloudState = {
	balance: BillingStatus | null
	loading: boolean
	error: boolean
}

const initialState: CloudState = {
	balance: null,
	loading: false,
	error: false,
}

const state = signal<CloudState>(initialState)
let accountId = $auth().data?.user.id

function onAccountChange(auth: ReturnType<typeof $auth>) {
	const nextAccountId = auth.data?.user.id
	if (nextAccountId === accountId)
		return

	accountId = nextAccountId
	state(initialState)
}

$auth.on(onAccountChange)

async function refreshBalance() {
	const requestedAccountId = $auth().data?.user.id
	if (!requestedAccountId)
		return

	state({...state(), loading: true, error: false})
	const result = await attemptAsync(() => billingClient.status())

	if ($auth().data?.user.id !== requestedAccountId)
		return

	if (!result.ok) {
		state({...state(), loading: false, error: true})
		return
	}

	state({balance: result.value, loading: false, error: false})
}

export const cloudStore = {state, refreshBalance}

