
import {css} from "lit"



export default css`
	wa-option {
		padding: 6px 10px 6px 3px;
		line-height: 16px;
	}

	wa-dialog {
		--spacing: 10px;
		font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
		color: #ddd;
	}

	wa-dialog::part(dialog) {
		border: 0;
		border-radius: 14px;
		background: #131315;
		box-shadow: 0 18px 60px #000b;
	}

	wa-dialog::part(header) {
		border: none;
		background: #131315;
		padding: 10px 12px 0;
	}

	wa-dialog::part(title) {
		color: #eeeef1;
		font-size: 13px;
		font-weight: 600;
	}

	wa-dialog::part(body) {
		background: #131315;
	}

	wa-input,
	wa-select,
	wa-number-input {
		--wa-form-control-background-color: #202020;
		--wa-form-control-border-color: transparent;
		--wa-form-control-border-color-hover: transparent;
		--wa-form-control-border-color-focus: #454545;
		--wa-form-control-border-radius: 7px;
		--wa-form-control-value-color: #dedede;
		--wa-form-control-placeholder-color: #777;
	}

	wa-input::part(base),
	wa-select::part(base),
	wa-number-input::part(base) {
		min-height: 2.2em;
		font-family: inherit;
		font-size: var(--font-size-xs);
	}

	.panel-title {
		display: flex;
		align-items: center;
		gap: 7px;
		font-size: 13px;
		font-weight: 600;
		color: #eeeef1;
	}

	wa-dialog::part(close-button__base) {
		width: 28px;
		height: 28px;
		min-height: 28px;
		padding: 0;
		font-size: 13px;
		color: #aaa;
		background: transparent;
		border: none;
	}

	wa-dialog::part(close-button__base):hover {
		color: #eee;
		background: #292929;
		border-radius: 6px;
	}

	.modal-footer {
		display: flex;
		align-items: center;
		gap: 6px;
		justify-content: end;
		margin-top: 10px;
		font-size: var(--font-size-xs);
	}

	.modal-footer wa-button::part(base) {
		min-height: 2.15em;
		border-radius: 6px;
		font-size: var(--font-size-xs);
	}
`
