
import {css} from "lit"

export default css`
.modal-footer {
	margin-top: 10px;
	padding-top: 0;
	border: none;
	flex-wrap: wrap;
}

	.grid {
		display: grid;
		grid-template-columns: 8em minmax(0, 1fr);
		gap: 6px 10px;
		align-items: stretch;
		padding: 12px;
		width: min(380px, 76vw);
		box-sizing: border-box;
		border-radius: 10px;
		background: #1c1c1e;
	}

	.label {
		display: flex;
		align-items: center;
		color: #bdbdbd;
		font-size: var(--font-size-xs);
	}

	div.value {
		color: #ddd;
		padding: 3px 10px;
		font-size: var(--font-size-xs);
	}

	.custom {
		min-width: 0;
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 1em;

		&::part(label) {
			color: #9a9a9a;
			margin: 0;
		}
	}

	.export {
		justify-content: space-between;

		.info {
			display: flex;
			align-items: center;
			flex-wrap: wrap;
			color: #aaa;
		}

		.spacer {
			display: inline-block;
			height: 15px;
			width: 1px;
			background: #2b2b2b;
			margin: 0.4em;
		}
	}

	.export > div:last-child {
		display: flex;
		margin-left: auto;
		gap: 0.5em;
	}


	.export-progress {
		width: min(400px, calc(100vw - 48px));
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 12px;
	}

	.export-progress-canvas-wrapper {
		width: 100%;
		aspect-ratio: 16 / 9;
		background: black;
		border-radius: 8px;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;

		canvas {
			width: 100%;
			height: 100%;
			object-fit: contain;
		}
	}

	.export-progress-details {
		display: grid;
		gap: 12px;
		padding: 12px;
		background: #1c1c1e;
		border-radius: 9px;
	}

	.export-progress-status {
		display: flex;
		align-items: center;
		gap: 11px;
		color: #eeeef1;
		font-size: var(--font-size-sm);
	}

	.export-progress-icon {
		display: grid;
		place-items: center;
		flex: 0 0 36px;
		height: 36px;
		border-radius: 9px;
		background: #ffffff0a;
		color: #c8c8d0;

		wa-icon { font-size: 17px; }
	}

	.export-progress-details[data-phase="complete"] .export-progress-icon {
		background: #62dd9714;
		color: #79d6a5;
	}

	.export-progress-details[data-phase="error"] .export-progress-icon {
		background: #e573731c;
		color: #e57373;
	}

	.export-progress-summary {
		display: grid;
		gap: 4px;
		min-width: 0;

		strong { font-weight: 600; }
	}

	.export-progress-percent {
		margin-inline-start: auto;
		font-size: 22px;
		letter-spacing: -.04em;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
		color: #dddde3;
	}

	.export-progress p {
		margin: 0;
		color: #aaa;
		font-size: var(--font-size-xs);
		line-height: 1.5;
		white-space: normal;
		overflow-wrap: anywhere;
	}

	.export-progress-error {
		padding: 10px;
		background: #161618;
		border-radius: 6px;
	}

	.export-progress-track {
		height: 5px;
		overflow: hidden;
		border-radius: 999px;
		background: #303033;
	}

	.export-progress-fill {
		height: 100%;
		border-radius: inherit;
		background: #d7d7de;
		transition: width 0.1s linear;
	}

	.export-progress-actions {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		gap: 8px;
	}

	.export-progress-download {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		justify-content: center;
		min-height: 30px;
		padding-inline: 12px;
		border-radius: 7px;
		text-decoration: none;
		font-weight: 600;
		font-size: var(--font-size-xs);
		background: #eeeef1;
		color: #161619;

		&:hover { background: white; }
	}
`
