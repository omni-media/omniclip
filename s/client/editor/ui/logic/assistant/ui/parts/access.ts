
import {ev} from "@e280/stz"
import {useStore} from "better-auth/react"
import {useEffect, useSyncExternalStore} from "react"
import type {AssistantRuntime} from "@assistant-ui/react"

import {authClient} from "../../../api/api.js"
import {cloudStore} from "../../../api/store.js"

export function useCloudAccess(runtime: AssistantRuntime) {
	const auth = useStore(authClient.useSession)
	const signedIn = !!auth.data
	const {balance, error: billingError} = useSyncExternalStore(cloudStore.state.on, cloudStore.state.get)

	useEffect(() => {
		if (!signedIn) return

		const refresh = cloudStore.refreshBalance
		void refresh()
		let running = runtime.thread.getState().isRunning
		const unsubscribe = runtime.thread.subscribe(() => {
			const next = runtime.thread.getState().isRunning
			if (running && !next)
				void refresh()
			running = next
		})
		const unlisten = ev<"focus">(window, {focus: refresh})
		return () => {
			unsubscribe()
			unlisten()
		}
	}, [auth.data?.user.id, signedIn, runtime])

	return {auth, signedIn, balance, billingError}
}

