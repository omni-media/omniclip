
import {css} from "lit"

export default css`@layer view {

:host {
	display: block;
}

.timeline-scrollbar {
	position: relative;
	height: 0.75em;
	background: #0f0f0f;
	border-top: 1px solid #242424;
	cursor: pointer;
	user-select: none;
}

.timeline-scrollbar-thumb {
	position: absolute;
	top: 0.19em;
	left: 0;
	height: 0.36em;
	background: #39393e;
	border-radius: 1em;
	cursor: grab;
}

.timeline-scrollbar-thumb[hidden] {
	display: none;
}

.timeline-scrollbar-thumb:hover {
	background: #55555b;
}

.timeline-scrollbar-thumb:active {
	background: #7a7a7a;
	cursor: grabbing;
}

}`
