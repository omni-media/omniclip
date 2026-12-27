
import {css, html} from 'lit'
import {shadow, useCss, useSignal} from '@e280/sly'
import {bridgePort} from '@omnimedia/omniso/mcp/protocol'

import themeCss from '../../../../theme.css.js'
import type {EditorContext} from '../../../../context/context.js'

import '@awesome.me/webawesome/dist/components/input/input.js'
import '@awesome.me/webawesome/dist/components/switch/switch.js'

export const McpSettings = shadow((context: EditorContext) => {
	useCss(themeCss, css`
		:host {
			display: block;
			line-height: 1.5;
		}

		section {
			display: flex;
			flex-direction: column;
			gap: 8px;
		}

		p {
			margin: 0;
			color: #aaa;
			font-size: 12px;
		}

		p:empty {
			display: none;
		}

		section > code {
			display: block;
			background: #141416;
			padding: 8px;
			border-radius: 6px;
			overflow-x: auto;
			white-space: nowrap;
			font-size: 11px;
		}
	`)

	const notice = useSignal('')
	const mcp = context.mcp
	const port = mcp.$port()
	const command = [
		'codex mcp add omniclip',
		location.origin !== 'http://127.0.0.1:3000' && `--env OMNICLIP_ORIGIN=${location.origin}`,
		port !== bridgePort && `--env OMNICLIP_MCP_PORT=${port}`,
		'-- npx -y @omnimedia/omniclipmcp@latest'
	].filter(Boolean).join(' ')

	const changePort = (event: Event) => {
		const input = event.currentTarget as HTMLInputElement
		const value = Number(input.value)

		if (Number.isInteger(value) && value >= 1 && value <= 65535) {
			mcp.$port(value)
			notice('')
		} else {
			input.value = String(port)
			notice('Use a port between 1 and 65535.')
		}
	}

	const copyCommand = async () => {
		try {
			await navigator.clipboard.writeText(command)
			notice('Setup command copied.')
		} catch {
			notice('Could not copy. Select the command above instead.')
		}
	}

	return html`
		<section>
			<wa-switch
				.checked=${mcp.$enabled()}
				@change=${(event: Event) =>
					mcp.setEnabled((event.currentTarget as HTMLInputElement).checked)}
			>
				Allow local MCP access
			</wa-switch>

			<wa-input
				label="Bridge port"
				type="number"
				min="1"
				max="65535"
				size="small"
				.value=${String(port)}
				?disabled=${mcp.$enabled()}
				@change=${changePort}
			></wa-input>

			<code>${command}</code>

			<wa-button size="small" @click=${copyCommand}>
				Copy setup command
			</wa-button>

			<p role="status">${notice()}</p>
		</section>
	`
})

