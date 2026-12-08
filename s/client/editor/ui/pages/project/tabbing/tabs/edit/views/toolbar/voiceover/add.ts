
import {Kind, O, type Id, type Item, type Media, type TimelineFile} from "@omnimedia/omnitool"

import {Idx, Index} from "../../../../../../../../logic/parts/index.js"
import type {EditorContext} from "../../../../../../../../../context/context.js"
import {wrapChild} from "../../../../../../../../logic/parts/operations/operations.js"

function addLane(omni: O, index: Index, viewed: Idx.Struct, lane: Item.Any): Id {
	if (viewed.kind === Kind.Stack) {
		omni.set<Item.Stack>(viewed.id, {childrenIds: [...viewed.childrenIds, lane.id]})
		return viewed.id
	}

	// A sequence needs a stack so its existing contents and the new lane can play together.
	const stack = omni.stack(viewed, lane)
	const parent = index.getParent(viewed.id)
	if (parent)
		omni.set<typeof parent>(parent.id, wrapChild(parent, viewed.id, stack))
	else
		omni.state.timeline = {...omni.timeline, rootId: stack.id}
	return stack.id
}

export function addVoiceover(context: EditorContext, media: Media, viewedId: Id, time: number) {
	const {session} = context
	const viewed = session.index.getItemMaybe(viewedId)
	if (!viewed || !Idx.isStruct(viewed))
		throw new Error("The timeline location no longer exists. Your audio is in the media bin.")
	const timeline = session.timeline.state as TimelineFile
	const omni = new O({timeline: {...timeline, items: [...timeline.items]}})
	const audio = omni.audio(media, {label: media.datafile.filename})
	const lane = time > 0 ? omni.sequence(omni.gap(time), audio) : audio
	const nextViewedId = addLane(omni, session.index, viewed, lane)

	if (!session.organization.rules(new Index(omni.timeline)).valid())
		throw new Error("This structure's rules do not allow the audio. Your audio is in the media bin.")

	session.timeline.mutate(state => Object.assign(state, omni.timeline))
	session.$viewedItemId(nextViewedId)
	session.$selectedItem(audio.id)
	session.canvas.scheduleDraw()
}

