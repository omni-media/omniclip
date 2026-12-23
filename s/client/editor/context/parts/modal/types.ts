
import {Content} from '@e280/sly'
import {EditorContext} from '../../context.js'

export type ModalControls<Result> = {
	resolve: (value: Result) => void
	reject: (error?: unknown) => void
	cancel: () => void
}

export type ModalDefinition<Result, Context = EditorContext> = {
	label: Content
	render: (
		context: Context,
		controls: ModalControls<Result>
	) => Content
}

export type ActiveModal = {
	label: Content
	body: Content
	cancel: () => void
}

