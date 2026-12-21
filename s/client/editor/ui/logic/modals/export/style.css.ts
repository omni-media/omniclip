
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
		width: min(30em, calc(100vw - 48px));
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1em;
	}

	.export-progress-canvas-wrapper {
		width: 100%;
		aspect-ratio: 16 / 9;
		background: #111;
		border-radius: 8px;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
		border: 1px solid #282828;
		pointer-events: none;

		& canvas {
			width: 100%;
			height: 100%;
			object-fit: contain;
			pointer-events: none;
		}
	}

	.export-progress-status {
		display: flex;
		align-items: center;
		gap: 0.6em;
		font-weight: 600;
	}

	.export-progress-status[data-error="true"] {
		color: #e57373;

		.export-progress-icon { color: inherit; }
	}

	.export-progress-icon {
		width: 1.4em;
		text-align: center;
		color: #69a7ff;
	}

	.export-progress p {
		margin: 0;
		color: #aaa;
		font-size: var(--font-size-xs);
		line-height: 1.5;
		white-space: normal;
		overflow-wrap: anywhere;
	}

	.export-progress-status[data-error="true"] + p {
		padding: 10px 12px;
		border-radius: 7px;
		background: #202020;
	}

	.export-progress-track {
		height: 0.35em;
		overflow: hidden;
		border-radius: 999px;
		background: #282828;
	}

	.export-progress-fill {
		height: 100%;
		border-radius: 999px;
		background: #69a7ff;
		transition: width 0.1s linear;
	}

	.export-progress-actions {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		gap: 1em;
	}

	.export-progress-download {
		color: #69a7ff;
	}
`
