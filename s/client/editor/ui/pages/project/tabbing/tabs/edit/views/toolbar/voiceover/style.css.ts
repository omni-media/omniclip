import {css} from "lit"

export default css`

:host {
	display: inline-flex;
}

.trigger {
	display: inline-flex;
	align-items: center;
	gap: 0.4em;
	height: 1.375rem;
	padding: 0 0.45rem;
	border: 0;
	border-radius: 0.3rem;
	background: var(--accent);
	color: #f2edf5;
	font: inherit;
	font-size: 0.75rem;
	white-space: nowrap;
	cursor: pointer;

	&:hover { background: var(--accent-hover); }
	:is(wa-icon, svg) { color: var(--accent-icon); }
}

@media (width < 1024px) {
	.trigger {
		justify-content: center;
		height: 28px;
		border-radius: 6px;
	}

	.trigger span {
		line-height: 1;
		text-box: trim-both cap alphabetic;
	}

	@container (width < 350px) {
		.trigger { width: 30px; padding: 0; }
		.trigger span { display: none; }
		.trigger wa-icon { font-size: 15px; }
	}
}

wa-popover {
	--max-width: min(25rem, calc(100vw - 2rem));

	&::part(body) {
		padding: 12px;
		font-size: var(--font-size-xs);
		border: 0;
		border-radius: 10px;
		background: #161616;
		box-shadow: 0 8px 24px #0005;
		color: #cfcfcf;
		font-family: Inter, ui-sans-serif, system-ui, sans-serif;
		text-shadow: none;
	}
}

h3 {
	margin: 0 0 10px;
	color: #eee;
	font-size: var(--font-size-xs);
	font-weight: 600;
}

.body {
	display: grid;
	gap: 8px;
	color: #cfcfcf;
	font-size: var(--font-size-xs);
}

p {
	margin: 0;
	color: #999;
	line-height: 1.5;
}

.error {color: #f2a5a5;}

.footer {
	display: flex;
	justify-content: end;
	gap: 6px;
}

.record, .generate {
	width: 100%;

	&:not([disabled])::part(base) {
		background: var(--accent);
		color: var(--accent-icon);
	}

	&:not([disabled])::part(base):hover {
		background: var(--accent-hover);
	}
}
`
