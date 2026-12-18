import {css} from "lit"

export default css`@layer view {
:host {
	position: fixed;
	inset: 0;
	z-index: 30;
	pointer-events: none;
	text-shadow: none;
}

.spotlight {
	inset: auto;
	margin: 0;
	padding: 0;
	background: transparent;
	pointer-events: none;
	position: fixed;
	border: 2px solid #eee;
	border-radius: 13px;
	box-shadow: 0 0 0 150vmax #000a;
}

article {
	inset: auto;
	margin: 0;
	border: 0;
	color: #eee;
	position: fixed;
	width: min(340px, 100% - 16px);
	max-height: calc(100dvh - 16px);
	overflow: auto;
	padding: 10px;
	background: #151517;
	border-radius: 15px;
	box-shadow: 0 6px 26px #0009, 0 0 0 1px #ffffff0d;
	pointer-events: auto;
	font-size: 13px;

	&[data-welcome] {
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
		box-shadow: 0 6px 26px #0009, 0 0 0 150vmax #000a;
	}
}

header, footer, .progress {
	display: flex;
	align-items: center;
	gap: 4px;
}

header {
	gap: 10px;
	padding: 2px;

	> wa-icon {
		padding: 10px;
		background: #202023;
		border-radius: 9px;
		box-sizing: content-box;
		font-size: 15px;
	}
}

small { color: #99999f; font-variant-numeric: tabular-nums; }
h2 { font-size: 14px; font-weight: 600; color: #fafafa; }
p {
	margin-block: 8px;
	padding: 12px;
	border-radius: 10px;
	color: #bcbcc2;
	background: #1e1e21;
	line-height: 1.55;
}
p :is(svg, wa-icon, img) {
	width: 1em;
	height: 1em;
	vertical-align: -0.14em;
}
.narration {
	display: block;
	margin-top: 6px;

	button {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		height: 21px;
		padding: 0 5px;
		vertical-align: middle;
		font-size: 11px;
		color: #f2edf5;
	}
	.record { background: #382528; }
	.record:enabled:hover { background: #4b2e33; }
	.record wa-icon { color: #ff929b; }
	.ai { background: #302740; }
	.ai:enabled:hover { background: #403253; }
}
b { white-space: nowrap; color: #eee; font-weight: 600; }
a, .inline-link {
	color: #b6baff;
	font-weight: 600;
	text-decoration: underline;
	text-underline-offset: 3px;

	&:hover, &:focus-visible { color: #d7d9ff; }
}

.progress {
	margin: 10px 2px;
	i { flex: 1; height: 3px; border-radius: 4px; background: #303033; }
	i[data-current] { background: #eee; }
}

button {
	display: grid;
	place-items: center;
	border: none;
	border-radius: 6px;
	padding-inline: 8px;
	height: 28px;
	cursor: pointer;
	background: transparent;
	color: #bbb;
	font: inherit;
	font-size: 12px;

	&:enabled:hover { background: #29292c; color: white; }
	&:disabled { opacity: .35; cursor: default; }
}

.inline-link {
	display: inline;
	height: auto;
	padding: 0;
	font: inherit;
	font-weight: 600;
	cursor: pointer;

	&:enabled:hover { background: transparent; color: #d7d9ff; }
}

header button, .next { margin-left: auto; }
.next {
	background: #eeeef1;
	color: #171719;
	font-weight: 600;
	padding-inline: 12px;

	&:enabled:hover { background: white; color: black; }
}

@media (pointer: coarse) {
	button { min-width: 36px; height: 36px; }
}
@media (max-height: 480px) {
	article { padding: 6px 10px; }
	header { padding: 0; }
	header > div { display: flex; flex-direction: row-reverse; gap: 8px; align-items: center; }
	header > wa-icon { padding: 5px; }
	small { font-size: 10px; }
	p { margin: 0; padding: 5px 8px; font-size: 12px; line-height: 1.35; }
	.progress { margin: 4px 0; }
}
}`
