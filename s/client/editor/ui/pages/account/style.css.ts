import {css} from "lit"

export default css`@layer view {

:host {
	display: block;
	min-height: 100%;
	background: #0f0f0f;
	color: #ccc;
	font-family: Inter, ui-sans-serif, system-ui, sans-serif;
	text-shadow: none;
}

main {
	display: grid;
	justify-items: center;
	padding: 48px 20px;
	grid-template-columns: minmax(0, 1fr);
}

.account-page {
	width: min(100%, 560px);
	display: grid;
	gap: 14px;
}

main.sign-in {
	min-height: 100svh;
	align-items: center;

	.account-page { width: min(100%, 380px); }
}

.sign-in-card {
	padding: 32px 24px 24px;
	border: 1px solid #ffffff0f;
	border-radius: 14px;
	background: #171717;
	box-shadow: 0 0 100px #7851ea17;
	text-align: center;

	h1 { margin: 18px 0 8px; }

	button.primary {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		margin-top: 24px;
		padding: 0 10px;
		background: white;
		font: 500 14px Roboto, sans-serif;

		img { clip-path: inset(25%); margin-left: -10px; }
		&:hover { background: #f0f0f0; }
	}
}

.page-heading {
	display: grid;
	gap: 14px;

	a {
		width: fit-content;
		color: #888;
		font-size: 13px;
	}
}

h1 {
	font-size: 24px;
	font-weight: 500;
	letter-spacing: -0.03em;
	color: #eee;
}

h2 {
	font-size: 18px;
	font-weight: 500;
	letter-spacing: -0.025em;
	color: #eee;
}

p {
	font-size: 13px;
	line-height: 1.6;
	color: #999;
}

.identity {
	display: flex;
	align-items: center;
	gap: 12px;
	padding-block: 4px 8px;

	> div {
		min-width: 0;
		overflow-wrap: anywhere;
	}

	strong { font-size: 14px; font-weight: 500; color: #eee; }
}

.avatar {
	display: grid;
	place-items: center;
	flex: none;
	width: 40px;
	height: 40px;
	border-radius: 50%;
	background: #292631;
	color: #d7ceff;
	font-size: 14px;
	font-weight: 600;
}

button {
	padding: 8px 12px;
	border: 0;
	border-radius: 7px;
	background: #292929;
	color: #ddd;
	font: inherit;
	font-size: 12px;
	font-weight: 500;
	line-height: 1.4;
	cursor: pointer;
	transition: background 0.12s ease;

	&:hover {
		background: #303030;
	}

	&.primary {
		background: #e4e4e4;
		color: #171717;
	}

	&.primary:hover {
		background: #fff;
	}

	&.quiet {
		margin-left: auto;
		flex-shrink: 0;
		padding: 7px 10px;
	}

	&:disabled {
		opacity: 0.5;
		cursor: wait;
	}
}

button:focus-visible, a:focus-visible, summary:focus-visible {
	outline: 2px solid #999;
	outline-offset: 3px;
}

a {
	color: #bbb;
	font-size: 13px;
}

.error {
	color: #e19a9a;
}

.plan-card {
	display: grid;
	gap: 16px;
	padding: 22px;
	border: 1px solid #ffffff0d;
	border-radius: 12px;
	background: radial-gradient(ellipse at top left, #8761ee1c, transparent 65%), #171717;
}

.plan-heading, .plan-heading h2, .badge {
	display: flex;
	align-items: center;
	gap: 8px;
}

.plan-heading {
	justify-content: space-between;
	flex-wrap: wrap;

	svg { width: 20px; color: #bda7ff; }
}

.badge {
	padding: 4px 9px;
	border-radius: 20px;
	color: #9ee2bc;
	background: #62dd9714;
	font-size: 11px;

	&::before {
		content: "";
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: currentColor;
	}

	&[data-ending] { color: #f0c897; background: #e6a14c14; }
}

.plan-meta { margin-top: -10px; color: #aaa; }
.plan-meta:empty { display: none; }

.credit-balances {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 14px;
	padding-block: 16px;
	border-block: 1px solid #ffffff10;

	> div { display: grid; gap: 4px; }

	strong {
		color: #eee;
		font-size: 18px;
		font-weight: 500;
		line-height: 1.15;
		font-variant-numeric: tabular-nums;
		overflow-wrap: anywhere;
	}

	span { color: #aaa; font-size: 12px; }

	.credit-total {
		grid-column: 1 / -1;
		display: flex;
		align-items: baseline;
		gap: 10px;

		strong { font-size: 34px; letter-spacing: -.04em; }
		span { flex: none; }
	}
}

.plan-actions {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;

	button { flex: 1 1 auto; }
}

.plan-price {
	display: flex;
	align-items: baseline;
	gap: 7px;

	strong {
		color: #eee;
		font-size: 34px;
		font-weight: 500;
		letter-spacing: -0.04em;
	}

	span {
		font-size: 13px;
		color: #888;
	}
}

.plan-features {
	display: grid;
	gap: 12px;
	padding: 0;
	list-style: none;
	color: #b0b0b0;
	font-size: 13px;

	li::before {
		content: "✓";
		display: inline-block;
		width: 23px;
		color: #888;
	}

	strong {
		color: #ddd;
		font-weight: 500;
	}
}

.subscribe {
	margin-top: 4px;
}

.checkout-note {
	margin-top: -10px;
	text-align: center;
	font-size: 12px;
	color: #888;
}

.retained-credits {
	padding: 12px;
	border-radius: 6px;
	background: #222;
	font-size: 12px;
}

.credit-details {
	background: #171717;
	border-radius: 9px;
	font-size: 12px;

	summary {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 12px 14px;
		border-radius: inherit;
		cursor: pointer;
		color: #ddd;
		font-weight: 500;

		&::-webkit-details-marker { display: none; }
		&:hover { background: #242424; }
		&::before {
			content: "";
			width: 5px;
			height: 5px;
			border: solid #777;
			border-width: 1px 1px 0 0;
			transform: rotate(45deg);
			margin-right: 4px;
		}

		svg { width: 14px; color: #aaa; }
	}

	&[open] summary::before { transform: rotate(135deg); }
	> p { padding: 0 14px 14px; }

	dl {
		display: grid;
		gap: 14px;
		margin: 10px 14px 14px;
	}

	dl > div {
		display: grid;
		grid-template-columns: 135px 1fr;
		gap: 16px;
		line-height: 1.6;
	}

	dt {
		color: #ccc;
	}

	dd {
		color: #929292;
	}
}

.credit-details p {
	font-size: 12px;
	color: #888;
}

@media (max-width: 480px) {
	main {
		padding: 52px 14px;
	}

	.plan-card {
		padding: 16px;
	}

	.plan-actions {
		flex-direction: column;
	}

	.credit-details dl > div {
		grid-template-columns: 1fr;
		gap: 3px;
	}
}

}`
