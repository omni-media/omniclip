
import {css} from "lit"

export default css`
:host {
	display: block;
	min-width: 0;
	min-height: 0;
	width: 100%;
	height: 100%;
	overflow: hidden;
}

.preview {
	position: relative;
	display: grid;
	place-items: center;
	width: 100%;
	height: 100%;
	min-width: 0;
	min-height: 0;
	overflow: hidden;
	pointer-events: auto;
}

.preview > sl-icon {
	color: #999;
	font-size: 1.4rem;
}

.preview[data-audio] {
	background: var(--media-control-background, #202020);
}

img {
	display: block;
	min-width: 0;
	min-height: 0;
	max-width: 100%;
	max-height: 100%;
	width: 100%;
	height: 100%;
	object-fit: contain;
}

.add,
.remove {
	position: absolute;
	display: grid;
	place-items: center;
	width: 22px;
	height: 22px;
	padding: 0;
	border: 0;
	border-radius: 6px;
	color: white;
	font-size: 11px;
	cursor: pointer;
	opacity: 0;
	transition: background 120ms ease, opacity 120ms ease;
}

.upload {
	position: absolute;
	inset: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	background: linear-gradient(to right, rgb(92 144 220 / 58%) var(--progress), rgb(0 0 0 / 48%) var(--progress));
	color: white;
	font-size: var(--font-size-xs);
	font-variant-numeric: tabular-nums;
	pointer-events: none;
}

.preview:is(:hover, :focus-within) > button {
	opacity: 1;
}

.add {
	right: 4px;
	bottom: 4px;
	background: #eeeef1;
	color: #171719;

	&:is(:hover, :focus-visible) {
		background: white;
	}
}

.remove {
	top: 4px;
	right: 4px;
	background: rgb(12 12 12 / 80%);

	&:is(:hover, :focus-visible) {
		background: #bd3535;
	}
}

@media (hover: none) {
	.add, .remove {
		opacity: 1;
		width: 30px;
		height: 30px;
	}

	.remove { left: 4px; right: auto; }
}
`
