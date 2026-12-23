
import {css, html} from 'lit'
import {shadow, useCss} from '@e280/sly'

import themeCss from "../../../../theme.css.js"
import modalCss from '../../../../context/parts/modal/modal.css.js'
import {ModalDefinition} from '../../../../context/parts/modal/types.js'

import '@awesome.me/webawesome/dist/components/icon/icon.js'
import '@awesome.me/webawesome/dist/components/button/button.js'

type ConfirmModalOptions = {
	title: string
	content: unknown
	yes?: string
	no?: string
	confirmVariant?: 'brand' | 'neutral' | 'success' | 'warning' | 'danger'
}

export const confirmModal = <Context>({
	title,
	content,
	yes = 'Yes',
	no = 'No',
	confirmVariant = 'brand',
}: ConfirmModalOptions): ModalDefinition<true, Context> => ({
	label: html`
		<div class="panel-title">
			<wa-icon name=${confirmVariant === "danger" ? "trash" : "circle-question"}></wa-icon>
			<span>${title}</span>
		</div>
	`,
	render: (_, controls) => shadow(() => {
		useCss(themeCss, modalCss, css`
			:host {
				display: block;
				width: min(24rem, calc(100vw - 4rem));
			}

			.modal-body {
				padding: 12px;
				border-radius: 9px;
				background: #1c1c1e;
				color: #c4c4ca;
				font-size: var(--font-size-sm);
				line-height: 1.5;
				overflow-wrap: anywhere;

				> p {
					margin: 0;
				}

				> p + p {
					margin-top: 0.75em;
				}
			}

			wa-button.danger::part(base) {
				background: #663535;
				color: #ffe3e3;
				font-weight: 600;
			}

			wa-button.danger::part(base):hover {
				background: #814242;
			}
		`)

		return html`
			<div class="modal">
				<div class="modal-body">
					${content}
				</div>

				<div class="modal-footer">
					<wa-button variant="neutral" @click=${controls.cancel}>
						${no}
					</wa-button>

					<wa-button
						class=${confirmVariant === "danger" ? "danger" : "primary"}
						variant=${confirmVariant}
						@click=${() => controls.resolve(true)}
					>
						${yes}
					</wa-button>
				</div>
			</div>
		`
	})()
})

