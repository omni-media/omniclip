
import {css, html} from 'lit'
import {debounce} from '@e280/stz'
import {shadow, useCss, useOnce, useSignal} from '@e280/sly'
import {bridgePort} from '@omnimedia/omniso/mcp/protocol'

import themeCss from '../../../../theme.css.js'
import type {EditorContext} from '../../../../context/context.js'

import '@awesome.me/webawesome/dist/components/input/input.js'
import '@awesome.me/webawesome/dist/components/switch/switch.js'

export const McpSettings = shadow((context: EditorContext) => {
	useCss(themeCss, css`
		:host {
			display: block;
			min-width: 0;
			line-height: 1.5;
		}

		section {
			display: flex;
			flex-direction: column;
			gap: 8px;
			min-width: 0;
		}

		p {
			margin: 0;
			color: #aaa;
			font-size: 12px;
		}

		p:empty {
			display: none;
		}

		.command {
			position: relative;
			min-width: 0;
		}

		.command code {
			display: block;
			min-width: 0;
			background: #141416;
			padding: 8px 40px 8px 8px;
			border-radius: 6px;
			overflow-x: auto;
			white-space: nowrap;
			font-size: 11px;
		}

		.command button {
			position: absolute;
			top: 4px;
			right: 4px;
			width: 26px;
			height: 26px;
			border: 0;
			border-radius: 4px;
			background: #303034;
			color: #ccc;
			cursor: pointer;
			opacity: 0;
			transition: opacity 0.15s;
		}

		.command:hover button, .command:focus-within button { opacity: 1; }
		.command button:hover { color: white; background: #414145; }
		@media (hover: none) { .command button { opacity: 1; } }
	`)

	const notice = useSignal('')
	const copied = useSignal(false)
	const resetCopied = useOnce(() => debounce(2000, () => copied(false)))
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
			notice('')
			copied(true)
			void resetCopied()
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
				Enable MCP access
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

			<div class="command">
				<code>${command}</code>
				<button type="button" aria-label=${copied() ? 'Copied' : 'Copy setup command'} title=${copied() ? 'Copied' : 'Copy setup command'} @click=${copyCommand}>
					<wa-icon name=${copied() ? 'check' : 'copy'}></wa-icon>
				</button>
			</div>

			<p role="status">${notice()}</p>
		</section>
	`
})

