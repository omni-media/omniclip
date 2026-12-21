
import {css} from "lit"

export default css`
:host { overflow: clip; }
.copy.visible .words span { animation-play-state: running; }

.countdown {
	position: absolute;
	bottom: 6px;
	left: 16px;
	right: 16px;
	height: 3px;
	border-radius: 999px;
	background: #a7bce31a;
	overflow: hidden;
	pointer-events: none;

	&::after {
		content: "";
		display: block;
		height: 100%;
		border-radius: inherit;
		background: #a7bce3;
		transform-origin: left;
		animation: countdown 7s linear both paused;
	}
}

.showcase[data-play].playing .countdown::after { animation-play-state: running; }

@keyframes countdown {
	from { transform: scaleX(0); }
	to { transform: scaleX(1); }
}

.typing, .connected { display: block; white-space: pre; }
.connected { margin-top: 3cqw; color: #85d9b3; }
@keyframes sky-drift {
	from { transform: translateY(-4%); }
	to { transform: translateY(4%); }
}

@media (prefers-reduced-motion: no-preference) {
	@supports (animation-timeline: scroll()) {
		.sky::before {
			animation: sky-drift linear both;
			animation-timeline: scroll(root);
		}
	}
}

@keyframes reveal {
	from { opacity: 0; transform: translateY(18px); }
	to { opacity: 1; transform: none; }
}
@keyframes type-line {
	from { clip-path: inset(0 100% 0 0); }
	to { clip-path: inset(0); }
}
@media (prefers-reduced-motion: no-preference) {
	.tool { transition: background-color .25s; }
	.tool button { transition: color .2s, background-color .2s; }
	.tool-details {
		transition: grid-template-rows .35s ease, opacity .25s;
	}
	.panels, .tool-captions p {
		transition: opacity .32s ease, translate .35s ease;
		&[aria-hidden="true"] { translate: 0 8px; }
	}

	:is(.hero, .features, article, .start) {
		& > * { transition: opacity .65s, translate .65s, scale .8s ease-out; }
		&:not(.visible, :focus-within) > :is(.editor, .art) { scale: .96; }
		&:not(.visible, :focus-within) > * { opacity: 0; translate: 0 18px; }
	}
	.art.visible {
		.typing { animation: type-line 1.4s steps(30) .4s backwards; }
		.typing + .typing { animation-delay: 1.8s; }
		.connected { animation: reveal .4s 3.3s backwards; }
	}
}
`

