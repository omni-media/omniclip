
import {ev} from "@e280/stz"
import type {BillingApi} from "@omnimedia/omniso/api"
import {useEffect, useMount, useSignal} from "@e280/sly"

import {cloudStore} from "../../logic/api/store.js"
import {$auth, billingClient} from "../../logic/api/api.js"

export type Pricing = Awaited<ReturnType<BillingApi["pricing"]>>

export function useCloudAccess() {
	const pricing = useSignal<Pricing | null>(null)
	const refresh = cloudStore.refreshBalance

	useEffect(() => {void refresh()})
	useEffect(() => {
		if ($auth().data?.user)
			void billingClient.pricing().then(pricing).catch(() => pricing(null))
		else
			pricing(null)
	})
	useMount(() => ev<"focus">(window, {focus: refresh}))

	const auth = $auth()
	return {
		auth,
		signedIn: !!auth.data,
		billing: {status: cloudStore.state().balance, prices: pricing(), error: cloudStore.state().error},
	}
}

export type BillingData = ReturnType<typeof useCloudAccess>["billing"]
