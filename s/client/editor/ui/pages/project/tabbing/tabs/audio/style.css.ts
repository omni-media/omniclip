import {css} from "lit"

export default css`@layer view {

:host {
	display: flex;
	flex-direction: column;
	width: 116px;
	max-width: 100%;
	height: 100%;
	min-height: 214px;
	border-radius: 10px;
	background: #171717;
	color: #ddd;
	font-family: Inter, ui-sans-serif, system-ui, sans-serif;
	text-shadow: none;
}

.master-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 6px;
	min-height: 40px;
	padding: 0 8px;

	strong {
		display: flex;
		align-items: center;
		gap: 5px;
		color: #eee;
		font-size: var(--font-size-xs);
		font-weight: 600;

		svg {
			width: 14px;
			height: 14px;
			color: #aaa;
		}
	}
}

.mute {
	width: 25px;
	height: 24px;
	padding: 0;
	border: 1px solid transparent;
	border-radius: 7px;
	background: #292929;
	color: #ccc;
	font: inherit;
	font-size: var(--font-size-xs);
	cursor: pointer;

	&:hover {
		color: #eee;
		background: #303030;
	}

	&[aria-pressed="true"] {
		border-color: #633137;
		background: #382124;
		color: #ff8991;
	}
}

.meter-zone {
	display: flex;
	flex: 1;
	min-height: 0;
	flex-direction: column;
	padding: 0 8px 6px;
}

.readout {
	display: flex;
	align-items: baseline;
	justify-content: center;
	gap: 5px;
	background: #242424;
	border-radius: 6px;
	line-height: 28px;

	output {
		color: #eee;
		font-size: 13px;
		font-weight: 500;
		font-variant-numeric: tabular-nums;
	}

	span {
		color: #aaa;
		font-size: 11px;
	}
}

.meter-grid {
	display: grid;
	flex: 1;
	min-height: 0;
	padding-inline: 5px;
	grid-template-columns: 24px 18px 1fr;
	gap: 6px;
}

wa-slider {
	align-self: center;
	width: 24px;
	height: calc(100% - 40px);
	--track-size: 6px;
	--thumb-width: 22px;
	--thumb-height: 14px;

	&::part(slider), &::part(track) {
		height: 100%;
	}

	&::part(track) {
		border-radius: 99px;
		background: #303030;
	}

	&::part(indicator) {
		background: transparent;
	}

	&::part(thumb) {
		border: 1px solid #ffffff24;
		border-radius: 5px;
		background: #eeeef1;
		box-shadow: 0 1px 3px #0004;
	}
}

.meter {
	position: relative;
	margin: 20px 0;
	overflow: hidden;
	border-radius: 7px;
	background: #0e0e0e;
}

.meter-level {
	position: absolute;
	inset: 0 3px;
	border-radius: 4px;
	background: linear-gradient(to top, #32936e, #58ca8e 60%, #e8c568 76%, #ef7771 var(--zero), #e95d5d);

	&::before {
		content: "";
		position: absolute;
		inset: 0 0 auto;
		height: calc(100% - var(--level));
		background: #0e0e0e;
		transition: height 0.16s ease;
	}
}

.scale {
	position: relative;
	margin: 20px 0;
	color: #a3a3a3;
	font-size: 10px;
	font-variant-numeric: tabular-nums;

	span {
		position: absolute;
		left: 0;
		right: 0;
		bottom: var(--position);
		transform: translateY(50%);
		text-align: right;
		white-space: nowrap;
		&[data-zero] {
			color: #eee;
			font-weight: 500;
		}
	}
}

}`
