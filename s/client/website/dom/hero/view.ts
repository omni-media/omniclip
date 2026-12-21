
import {html} from "lit"
import {shadow, useCss, useMount, useSignal} from "@e280/sly"

import styleCss from "./style.css.js"
import {useMotion} from "./motion.js"
import motionCss from "./motion.css.js"
import {discord, github, starNumber, tools} from "./constants.js"
import starSvg from "../../../editor/ui/icons/gravity-ui/star.svg.js"
import githubSvg from "../../../editor/ui/icons/remix-icon/github.svg.js"
import discordSvg from "../../../editor/ui/icons/remix-icon/discord.svg.js"

export const Hero = shadow(() => {
	useCss(styleCss, motionCss)

	const motion = useMotion()
	const selectedTool = useSignal(tools[0])
	const active = selectedTool()
	const autoplay = useSignal(!matchMedia("(prefers-reduced-motion: reduce)").matches)
	const stars = useSignal<number | null>(null)

	useMount(() => {
		const controller = new AbortController()
		fetch("https://api.github.com/repos/omni-media/omniclip", {signal: controller.signal})
			.then(response => response.ok ? response.json() : null)
			.then(repo => { if (repo) stars(repo.stargazers_count) })
			.catch(() => {})
		return () => controller.abort()
	})

	const starCount = stars()
	const starBadge = starCount === null ? null : html`
		<small class="star-count" title="${starCount.toLocaleString()} GitHub stars" aria-label="${starCount.toLocaleString()} stars">
			<span aria-hidden="true">${starSvg}</span>${starNumber.format(starCount)}
		</small>
	`

	return html`
		<header class="site-header">
			<nav>
				<a class="brand" href="/">
					<img src="/assets/logos/master/selected-horizontal-white.svg" alt="Omniclip" />
				</a>

				<div class="nav-actions">
					<a class="social" href=${github} target="_blank" rel="noreferrer">
						<span aria-hidden="true">${githubSvg}</span>GitHub
						${starBadge}
					</a>
					<a class="social" href=${discord} target="_blank" rel="noreferrer">
						<span aria-hidden="true">${discordSvg}</span>Discord
					</a>
					<a class="account" href="/editor/#/account">Account</a>
					<a class="primary nav-cta" href="/editor/#/projects">Open editor <span aria-hidden="true">↗</span></a>
				</div>
			</nav>
		</header>

		<main ${motion}>
			<div class="sky" aria-hidden="true"></div>
			<section class="hero">
				<div class="copy">
					<h1 aria-label="Turn footage into highlights.">Turn footage into <span class="words" aria-hidden="true">
						<span>highlights.</span>
						<span>stories.</span>
						<span>montages.</span>
						<span>shorts.</span>
					</span></h1>
					<p>Drop your clips into a free, open-source video editor.<br />
						<span>Edit by hand or ask Omniclip Pro for a first cut.</span></p>
					<a class="primary" href="/editor/#/projects">Open the editor</a>
				</div>

				<figure class="editor">
					<img src="/assets/editor.webp" srcset="/assets/editor-2x.webp 2x" width="1440" height="880" fetchpriority="high"
						alt="Omniclip editing Beyond Earth, with Cassini’s view of Jupiter partly in shadow and a timeline of space photography, titles and two audio tracks" />
				</figure>
			</section>

			<section class="features" aria-labelledby="features-title">
				<h2 id="features-title">Explore the editor</h2>
				<div class="showcase" ?data-play=${autoplay()}>
					<div class="tool-picker" role="group" aria-label="Explore editing tools">
						${tools.map((tool, index) => html`
							<div class="tool">
								<button type="button" aria-pressed=${tool === active} aria-controls="tool-preview"
									@click=${() => {
										autoplay(false)
										selectedTool(tool)
									}}>
									<span aria-hidden="true">${tool.icon}</span>${tool.name}
								</button>
								<div class="tool-details" aria-hidden=${tool !== active}>
									<div><p>${tool.description}</p></div>
								</div>
								${tool === active && autoplay() ? html`
									<span class="countdown" aria-hidden="true"
										@animationend=${() => selectedTool(tools[(index + 1) % tools.length])}></span>
								` : null}
							</div>
						`)}
					</div>
					<div id="tool-preview" aria-live=${autoplay() ? "off" : "polite"}>
						<div class="tool-captions">
							${tools.map(tool => html`<p aria-hidden=${tool !== active}>${tool.description}</p>`)}
						</div>
						<div class="capture">
							${tools.map(tool => html`
								<div class="panels ${tool.layout}" aria-hidden=${tool !== active}>
									${tool.panels.map(panel => html`
										<img src="/assets/editing-tools/${panel.image}.webp" alt=${panel.alt} loading="lazy" />
									`)}
								</div>
							`)}
						</div>
					</div>
				</div>
			</section>

			<article>
				<div class="description">
					<h2>Built-in AI assistant</h2>
					<p>Analyze footage, edit clips, find highlights and generate transcriptions.</p>
					<small>Cloud AI requires Pro.</small>
				</div>
				<div class="art assistant">
					<img src="/assets/editing-tools/chat.webp" width="920" height="1360" loading="lazy"
						alt="Omniclip AI welcome screen with six starter prompts for captions, titles, pacing and highlights, plus a field for your own request." />
				</div>
			</article>

			<article>
				<div class="description">
					<h2>Bring your own<br />AI assistant</h2>
					<p>Connect your favorite AI assistant through Omniclip’s local MCP server.</p>
					<ul class="clients" aria-label="MCP clients">
						<li class="codex">Codex</li>
						<li class="claude">Claude Code</li>
						<li class="bionic">LM Studio Bionic</li>
					</ul>
					<a class="guide" href="${github}/blob/dev/s/server/mcp/README.md" target="_blank" rel="noreferrer">MCP setup guide ↗</a>
				</div>
				<div class="art terminal" role="img" aria-label="Codex command to register the local Omniclip MCP server">
					<div class="shell">
						<div class="shell-title"><i></i><i></i><i></i> Terminal</div>
						<code><span class="typing"><b>$</b> codex mcp add <em>omniclip</em> -- \\</span><span class="typing">  npx --no-install omniclipmcp</span><span class="connected">✓ Connected to Omniclip</span></code>
					</div>
				</div>
			</article>

			<article>
				<div class="description">
					<h2>Open source</h2>
					<p>Explore the code, contribute a feature, or make Omniclip your own.</p>
				</div>
				<a class="repository" href=${github} target="_blank" rel="noreferrer">
					<span aria-hidden="true">${githubSvg}</span>View on GitHub ${starBadge}
				</a>
			</article>

			<section class="start">
				<img src="/assets/logos/master/selected-symbol-white.svg" width="68" height="44" alt="" />
				<h2>Ready to create?</h2>
				<a class="primary" href="/editor/#/projects">Open the editor <span aria-hidden="true">↗</span></a>
			</section>
		</main>

		<footer class="site-footer">
			<div class="credit">
				<img src="/assets/logos/master/selected-symbol-white.svg" width="30" height="20" alt="Omniclip" />
				<span>Built by <a href="https://github.com/zenkyuv" target="_blank" rel="noreferrer">Przemek Gałęzki</a></span>
			</div>
			<div>
				<a class="social" href=${github} target="_blank" rel="noreferrer">
					<span aria-hidden="true">${githubSvg}</span>GitHub
				</a>
				<a class="social" href=${discord} target="_blank" rel="noreferrer">
					<span aria-hidden="true">${discordSvg}</span>Discord
				</a>
				<a href="/editor/#/account">Account</a>
			</div>
		</footer>
	`
})

