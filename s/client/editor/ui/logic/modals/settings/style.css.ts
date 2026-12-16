import {css} from "lit"

export default css`
.modal-footer {
	margin-top: 10px;
	padding-top: 0;
	border: none;
	flex-wrap: wrap;
}

	.settings-modal {
		display: flex;
		flex-direction: column;
		gap: 8px;
		width: min(460px, 78vw);
	}

	.settings-modal section {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 10px;
		border-radius: 10px;
		background: #1c1c1e;
	}

	.section-label {
		margin-bottom: 3px;
		color: #eeeef1;
		font-weight: 600;
	}

	wa-details {
		--spacing: 8px;
		scroll-margin-top: 12px;
		font-size: inherit;

		&::part(base) {
			background: #1c1c1e;
			border: none;
			border-radius: 10px;
			overflow: hidden;
		}

		&::part(header) {
			min-height: 36px;
			padding: 0 10px;
		}

		&::part(header):hover {
			background: #272729;
		}

		&::part(icon) {
			
			color: #9d9d9d;
		}

		&::part(summary) {
			display: block;
			flex: 1;
		}

		&::part(content) {
			display: grid;
			gap: 6px;
			padding: 4px 10px 10px;
		}
	}

	[slot="summary"] {
		display: flex;
		justify-content: space-between;
		color: #eeeef1;
		font-weight: 600;

		span {
			color: #aaa;
			font-weight: 400;
		}
	}

	.connection {
		display: flex;
		align-items: center;
		gap: 7px;

		&::before {
			content: "";
			width: 7px;
			height: 7px;
			transform: translateY(1px);
			border-radius: 50%;
			background: #f07878;
		}

		&[data-status="connecting"]::before {background: #eab75d;}
		&[data-status="connected"]::before {background: #42cf96;}
	}

	.field {
		display: grid;
		grid-template-columns: 7.8em minmax(0, 1fr);
		gap: 0.65em;
		align-items: stretch;
		color: #bdbdbd;
		font-size: var(--font-size-xs);
	}

	.field > span {
		display: flex;
		align-items: center;
	}

	.field wa-option {
		font-size: var(--font-size-xs);
	}

	.model-row {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto auto;
		gap: 0.65em;
		align-items: center;
		min-height: 2.2em;
		color: #ccc;
		font-size: var(--font-size-xs);
	}

	.model-size, .storage-status, .storage-summary {
		color: #aaa;
	}

	.model-name {
		display: flex;
		flex-direction: column;
		gap: 0.15em;
	}

	.model-name small {
		color: #999;
		font-size: calc(var(--font-size-xs) - 1px);
	}

	.storage-status, .storage-summary {
		font-size: var(--font-size-xs);
	}

	.storage-status.error {
		color: #d77;
	}

	.storage-summary {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1em;
		margin-top: 0.4em;
		padding-top: 0.55em;
		border-top: 1px solid #242424;
	}
`
