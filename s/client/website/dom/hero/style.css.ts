
import {css} from "lit"

export default css`
*, *::before, *::after { box-sizing: border-box; }
h1, h2, h4, p, figure { margin: 0; }

:host {
	isolation: isolate;
	display: block;
	min-height: 100svh;
	background: #0b0b0b;
	color: #e8e8e8;
	font-family: Inter, ui-sans-serif, system-ui, sans-serif;
	-webkit-font-smoothing: antialiased;
}

a {
	color: #929292;
	text-decoration: none;
	transition: color 140ms ease, background 140ms ease;

	&:hover { color: #eee; }
	&:focus-visible { outline: 2px solid #bbb; outline-offset: 5px; }
}

main, nav, .site-footer {
	width: min(1120px, calc(100% - 48px));
	margin-inline: auto;
}

.site-header {
	position: sticky;
	top: 12px;
	z-index: 3;
	padding-top: 12px;
	margin-top: -12px;
	pointer-events: none;
}

nav {
	display: flex;
	align-items: center;
	justify-content: space-between;
	pointer-events: auto;
	min-height: 54px;
	padding: 8px 10px 8px 18px;
	border-radius: 14px;
	background: #101012a8;
	backdrop-filter: blur(18px);
	gap: 20px;
}

@supports (animation-timeline: scroll()) {
	nav {
		animation: shade-nav linear both;
		animation-timeline: scroll();
		animation-range: 0px 120px;
	}
}

@keyframes shade-nav {
	from { background-color: transparent; backdrop-filter: blur(0); }
}

.brand, .nav-actions { display: flex; align-items: center; }

.brand {

	img {
		display: block;
		width: auto;
		height: 20px;
	}
}

.nav-actions { gap: 24px; font-size: 12px; }

.nav-actions a:not(.primary) {
	color: #b0b0b6;
	&:hover { color: white; }
}

.social {
	display: inline-flex;
	align-items: center;
	gap: 6px;

	span, svg { display: block; width: 15px; height: 15px; }
	&:hover .star-count { color: inherit; }
}

.star-count {
	display: inline-flex;
	align-items: center;
	gap: 4px;
	margin-left: 2px;
	padding: 3px 7px;
	border-radius: 999px;
	background: #ffffff10;
	color: #aaaab2;
	font-size: 11px;
	line-height: 1.2;
	font-variant-numeric: tabular-nums;
	transition: color 140ms ease;

	span, svg { display: block; width: 12px; height: 12px; }
}

.copy, .start { text-align: center; }
.copy { position: relative; z-index: 1; padding: clamp(48px, 7vw, 104px) 0 56px; }

h1, h2 {
	color: #fafafa;
	line-height: 1.06;
	letter-spacing: -.055em;
	font-weight: 600;
	text-wrap: balance;
}

h1 { font-size: clamp(42px, 5vw, 68px); }
h2 { font-size: clamp(34px, 4vw, 54px); }

.copy p {
	margin: 24px auto 34px;
	font-size: clamp(17px, 1.65vw, 23px);
	line-height: 1.5;
	letter-spacing: -.025em;
	text-wrap: balance;
	span { color: #aaa; }
}

.description small {
	display: block;
	margin-top: 16px;
	color: #999;
	font-size: 13px;
	line-height: 1.6;
}

.primary {
	display: inline-flex;
	align-items: center;
	gap: 16px;
	padding: 13px 22px;
	border-radius: 10px;
	background: #ededee;
	color: #141416;
	font-size: 15px;
	font-weight: 600;
	&:hover { background: white; color: black; }
	span { font-size: 18px; }
}

.nav-cta {
	gap: 7px;
	padding: 9px 12px;
	border-radius: 8px;
	font-size: 12px;
	white-space: nowrap;
	span { font-size: 14px; line-height: 1; }
}


.words {
	display: inline-grid;
	text-align: left;

	span {
		grid-area: 1 / 1;
		padding-bottom: .14em;
		margin-bottom: -.14em;
		background: linear-gradient(110deg, #e9edff, #abb7d1 58%, #899bc1);
		background-clip: text;
		color: transparent;
	}

	span:not(:first-child) { opacity: 0; }
}

@keyframes rotate-word {
	0%, 22.5% { opacity: 1; transform: none; filter: none; }
	25%, 97.49% { opacity: 0; transform: translateY(-12%); filter: blur(5px); }
	97.5% { opacity: 0; transform: translateY(12%); filter: blur(5px); }
	100% { opacity: 1; transform: none; filter: none; }
}

main {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	position: relative;
}

.sky {
	mix-blend-mode: lighten;
	position: absolute;
	grid-row: 1 / 6; /* Hero through Open source */
	inset: -80px auto calc(-1 * clamp(170px, 12vw, 220px)) 50%;
	width: 100vw;
	translate: -50% 0;
	overflow: hidden;
	pointer-events: none;
	z-index: -1;
}

.sky::before {
	content: "";
	position: absolute;
	inset: -5% 0;
	background: url("/assets/star-map.webp") center / cover no-repeat;
}

.sky::after {
	content: "";
	position: absolute;
	inset: 0;
	background: linear-gradient(#0009 calc(100% - 180px), #000);
}

.editor {
	width: min(1240px, 96vw);
	margin-inline: calc((100% - min(1240px, 96vw)) / 2);
	padding: min(1.4vw, 16px);
	border-radius: 16px;
	position: relative;
	isolation: isolate;
	box-shadow: 0 24px 70px #0008;

	&::before, &::after {
		content: "";
		position: absolute;
		pointer-events: none;
	}

	&::before {
		z-index: -2;
		inset: -52% -32% -30%;
		background:
			radial-gradient(ellipse 42% 38% at 43% 35%, #668cc722, #668cc712 42%, #668cc705 76%, transparent),
			radial-gradient(ellipse 34% 35% at 66% 38%, #eeb36c14, #eeb36c0d 45%, transparent);
	}

	&::after {
		z-index: -1;
		inset: 0;
		border-radius: inherit;
		background: radial-gradient(540px circle at var(--spot, 50% 0%), #ffffff1f, transparent),
			linear-gradient(#17191e88, #090a0cf5);
		box-shadow: inset 0 0 0 1px #ffffff24;
	}

	img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 7px;
		box-shadow: 0 16px 48px #0009, 0 0 0 1px #ffffff21;
	}
}

@media (prefers-reduced-motion: no-preference) {
	.words span {
		animation: rotate-word 12s ease infinite paused;
		&:nth-child(2) { animation-delay: -9s; }
		&:nth-child(3) { animation-delay: -6s; }
		&:nth-child(4) { animation-delay: -3s; }
	}

	.nav-cta span { transition: transform 180ms; }
	.nav-cta:hover span { transform: translate(2px, -2px); }
}

main > :is(.features, article, .start) {
	margin-top: clamp(128px, 17.15vw, 240px);
}

main > .features {
	margin-top: clamp(128px, 24vw - 55px, 280px);
}

.showcase {
	display: grid;
	grid-template-columns: minmax(280px, 1fr) minmax(0, 1.8fr);
	align-items: center;
	gap: 6%;
	margin-top: 48px;
}

.tool-picker {
	display: grid;
	gap: 6px;

	button {
		display: flex;
		align-items: center;
		gap: 14px;
		width: 100%;
		padding: 13px 16px;
		border: 0;
		border-radius: 10px;
		background: transparent;
		color: #a4a4ab;
		font: inherit;
		font-weight: 500;
		cursor: pointer;

		&:hover { background: #171719; color: #eee; }
		&[aria-pressed="true"] { background: transparent; color: white; }
		&:focus-visible { outline: 2px solid #a7bce3; }
	}
	svg, .voiceover-icon { display: block; width: 20px; height: 20px; }

	.voiceover-icon {
		background: currentColor;
		mask: url("/assets/ai-voiceover.svg") center / contain no-repeat;
	}
}

.capture, .art {
	position: relative;
	isolation: isolate;

	&::before {
		content: "";
		position: absolute;
		inset: -48% -90%;
		pointer-events: none;
		z-index: -1;
		background:
			radial-gradient(ellipse 42% 44% at 43% 46%,
				rgb(var(--light) / .1), rgb(var(--light) / .045) 42%, rgb(var(--light) / .008) 76%, transparent),
			radial-gradient(ellipse 38% 42% at 62% 56%,
				rgb(var(--accent) / .065), rgb(var(--accent) / .025) 45%, transparent);
	}
}

.capture {
	--light: 56 89 128;
	--accent: 68 104 119;
	container-type: size;
	display: grid;
	place-items: center;
	grid-template: 100% / 100%;
	height: clamp(475px, 42vw, 530px);
}

.panels {
	display: grid;
	grid-template: 100% / 100%;
	width: min(90cqw, 134cqh);
	height: min(86cqh, 96cqw);

	img {
		grid-area: 1 / 1;
		align-self: start;
		width: 62%;
		max-height: 100%;
		object-fit: contain;
		border-radius: 10px;
		box-shadow: 0 12px 40px #0007, 0 0 0 1px #ffffff14;
	}
	img:last-child { place-self: end; width: 52%; }

	&.media {
		height: min(86cqh, 105cqw);
		img:only-child { place-self: center; width: auto; height: 100%; }
	}
	&.timeline {
		img:first-child { width: 94%; align-self: end; }
		img:last-child { width: 44%; align-self: start; }
	}
	&.shortcuts {
		img:first-child { width: 80%; }
		img:last-child { width: 38%; }
	}
	&.voiceover {
		img:first-child { width: 44%; }
		img:last-child { width: 58%; }
	}
	&.creative {
		img { width: 36%; align-self: center; }
		img:nth-child(2) { justify-self: end; }
		img:last-child { justify-self: center; translate: 0 32%; }
	}
}

@container (max-width: 480px) {
	.panels {
		img { width: 62%; }
		img:last-child { width: 60%; }
		&.creative {
			img { width: 48%; align-self: start; }
			img:last-child { width: 50%; align-self: end; translate: none; }
		}
		&.voiceover {
			height: min(92cqh, 108cqw);
			img:first-child { width: 54%; }
			img:last-child { width: 65%; }
		}
	}
}

.tool {
	position: relative;
	border-radius: 12px;
	&:has([aria-pressed="true"]) { background: #19191b; }
}

.tool-details {
	display: grid;
	grid-template-rows: 1fr;
	& > div { overflow: hidden; }
	&[aria-hidden="true"] { grid-template-rows: 0fr; opacity: 0; }
}

.panels, .tool-captions p {
	grid-area: 1 / 1;
	&[aria-hidden="true"] { opacity: 0; pointer-events: none; }
}

.showcase p {
	color: #b6b6bd;
	font-size: 15px;
	line-height: 1.5;
	padding: 0 16px 16px 50px;
}

.tool-captions { display: none; }

@media (max-width: 760px) {
	.showcase { grid-template-columns: minmax(0, 1fr); gap: 20px; margin-top: 28px; }
	.tool-picker {
		grid-template-columns: repeat(2, 1fr);
		button { gap: 8px; padding: 11px 8px; font-size: 13px; }
		svg, .voiceover-icon { width: 16px; height: 16px; }
		.tool-details { display: none; }
	}
	.tool-captions { display: grid; margin-bottom: 18px; }
	.tool-captions p { padding: 0; }
	.capture { height: clamp(340px, 86vw, 440px); }
}

article {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	align-items: center;
	gap: 6%;

	&:nth-of-type(even) .description { order: 1; padding-left: 5%; }
}

.description {
	p {
		margin-top: 22px;
		color: #bbb;
		font-size: 17px;
		line-height: 1.65;
		letter-spacing: -.015em;
	}
	p, small { max-width: 40ch; }
	.guide { display: inline-block; margin-top: 20px; color: #b0dac7; }
	.guide:hover { color: white; }
}

.clients {
	display: flex;
	flex-wrap: wrap;
	gap: 12px 22px;
	margin: 24px 0 4px;
	padding: 0;
	list-style: none;

	li {
		display: flex;
		align-items: center;
		gap: 8px;
		color: #e8e8e8;
		font-size: 14px;
		font-weight: 500;
		&::before {
			content: "";
			width: 22px;
			height: 22px;
			mask: var(--logo) center / contain no-repeat;
			background: var(--brand);
		}
	}
	.codex { --logo: url("/assets/logos/mcp/codex.svg"); --brand: #75baff; }
	.claude { --logo: url("/assets/logos/mcp/claudecode.svg"); --brand: #e58b68; }
	.bionic { --logo: url("/assets/logos/mcp/lmstudio.svg"); --brand: #b19afa; }
}

.art {
	aspect-ratio: 1.22;
	display: grid;
	place-content: center;
	grid-template-columns: 86%;
	container-type: size;
}

.assistant {
	--light: 102 81 174;
	--accent: 68 94 156;
	aspect-ratio: auto;
	container-type: inline-size;
	padding-block: 7%;

	img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 2cqw;
		box-shadow: 0 4cqw 10cqw #0005;
	}
}

.terminal {
	--light: 36 102 77;
	--accent: 39 94 103;
}

.shell {
	border: 1px solid #ffffff17;
	border-radius: 3cqw;
	box-shadow: 0 4cqw 10cqw #0005;
	background: #0e1010;
	.shell-title {
		display: flex;
		gap: 1cqw;
		align-items: center;
		font-size: 2.6cqw;
		color: #aaa;
		background: #1a1d1c;
		border-radius: 3cqw 3cqw 0 0;
		padding: 2.2cqw 3cqw;
		i { width: 1.7cqw; aspect-ratio: 1; border-radius: 50%; background: #686971; }
		i:last-child { margin-right: 2cqw; }
	}
	code { display: block; padding: 6cqw 4cqw 5cqw; font-size: 3.6cqw; line-height: 1.8; }
	b { color: #aaa; }
	em { font-style: normal; color: #85d9b3; }
}

.start {
	padding-bottom: clamp(110px, 14vw, 210px);
	img { margin-bottom: 24px; }
	.primary { margin-top: 32px; }
}


.repository {
	justify-self: center;
	display: inline-flex;
	align-items: center;
	gap: 9px;
	padding: 13px 20px;
	border-radius: 10px;
	background: #ffffff10;
	color: #eee;
	font-size: 15px;
	font-weight: 500;

	> span, > span svg { display: block; width: 18px; height: 18px; }
	&:hover { background: #ffffff1c; }
}

.site-footer, .site-footer div {
	display: flex;
	align-items: center;
	gap: 24px;
	flex-wrap: wrap;
}

.site-footer {
	justify-content: space-between;
	padding-block: clamp(48px, 5vw, 72px);
	color: #898990;
	font-size: 13px;

	.credit { gap: 12px; }
	.credit img { opacity: .8; }
	a { color: #b0b0b6; }
	a:hover { color: white; }
}

@media (max-width: 760px) {
	main, nav, .site-footer { width: calc(100% - 36px); }
	nav { gap: 8px; padding-inline: 12px 8px; }
	.nav-actions .social, .nav-actions .account { display: none; }
	.copy { padding: 54px 0 40px; }
	.copy p { max-width: 420px; }
	.copy p span { display: block; margin-top: 4px; }
	h1 { font-size: clamp(32px, 10.4vw, 42px); }
	.editor { border-radius: 7px; img { border-radius: 3px; } }
	article {
		max-width: 510px;
		margin-inline: auto;
		grid-template-columns: 1fr;
		gap: 30px;
		&:nth-of-type(even) .description { order: 0; padding-left: 0; }
	}
	.description p { margin-top: 15px; font-size: 16px; }
	.assistant { grid-template-columns: 94%; padding-block: 3%; }
	.site-footer { justify-content: center; gap: 14px; }
	.site-footer .credit { width: 100%; justify-content: center; }
	.site-footer a { padding-block: 8px; }
	.repository { justify-self: start; }
}
`

