
import {fileURLToPath} from 'node:url'
import {z, type infer as Infer} from 'zod'
import {readFile, realpath} from 'node:fs/promises'
import {isAbsolute, relative, resolve, sep} from 'node:path'
import type {TimelinePatch} from '@omnimedia/omniso/timeline'
import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js'
import type {ProjectSettingsUpdate} from '@omnimedia/omniso/settings'
import type {CallToolResult} from '@modelcontextprotocol/sdk/types.js'
import type {AudioAnalyzeRequest} from '@omnimedia/omniso/mcp/protocol'

import {editorTools} from './tools.js'
import {EditorBridge} from './bridge/node.js'
import type {connectVision} from './vision.js'
import {mcpInstructions, timelineSkill} from './instructions.js'

type Vision = Awaited<ReturnType<typeof connectVision>>
type EditorToolInput = Infer<typeof editorTools[number]['inputSchema']>

export function createMcpServer(bridge: EditorBridge, vision: Vision) {
	const server = new McpServer(
		{name: 'omniclip', version: '0.1.0'},
		{instructions: mcpInstructions}
	)

	server.registerTool('read_timeline_skill', {
		description: 'Read an Omnitool timeline skill file, such as references/animation.md or assets/transitions.json.',
		inputSchema: z.object({path: z.string().describe('Path relative to the timeline skill directory')})
	}, async ({path}) => {
		try {
			const root = await realpath(fileURLToPath(timelineSkill))
			const file = await realpath(resolve(root, path))
			const within = relative(root, file)
			if (!within || within === '..' || within.startsWith(`..${sep}`) || isAbsolute(within))
				throw new Error('Invalid timeline skill path')
			return {content: [{type: 'text', text: await readFile(file, 'utf8')}]}
		} catch {
			return {isError: true, content: [{type: 'text', text: 'Timeline skill file not found or invalid.'}]}
		}
	})

	const executeEditorTool = async (
		name: string,
		args: EditorToolInput,
		signal: AbortSignal
	) => {
		signal.throwIfAborted()

		switch (name) {
			case 'read_project_context':
				return bridge.callEditor(editor => editor.read_project_context(), signal)
			case 'create_item':
				return bridge.callEditor(editor => editor.create_item(), signal)
			case 'patch_timeline':
				return bridge.patch(args as TimelinePatch, signal)
			case 'update_settings':
				return bridge.callEditor(editor => editor.update_settings(args as ProjectSettingsUpdate), signal)
			case 'audio_analyze':
				return bridge.analyzeAudio(args as AudioAnalyzeRequest, signal)
			case 'provide_media': {
				const context = await bridge.callEditor(editor => editor.read_project_context(), signal)
				const item = context.timeline.items.find(item =>
					'itemId' in args && item.id === args.itemId
				)

				if (!item || !('mediaHash' in item))
					throw new Error('Choose a media item from the latest context.')

				const media = await bridge.provide(item.mediaHash, signal)

				return {
					itemId: item.id,
					...media,
					timingUnit: 'milliseconds',
					sourceDuration: media.duration,
					sourceStart: 'start' in item ? item.start : 0,
					duration: 'duration' in item ? item.duration : media.duration
				}
			}
			default:
				throw new Error(`Unknown editor tool: ${name}`)
		}
	}

	for (const {name, ...tool} of editorTools) {
		server.registerTool(name, tool, async (input: EditorToolInput, {signal}: {signal: AbortSignal}): Promise<CallToolResult> => ({
			content: [{
				type: 'text',
				text: JSON.stringify(await executeEditorTool(name, input, signal))
			}]
		}))
	}

	for (const {name, ...tool} of vision.tools) {
		server.registerTool(name, tool, async (input, {signal}) =>
			await vision.call(name, input as Record<string, unknown>, signal) as CallToolResult
		)
	}

	return server
}

