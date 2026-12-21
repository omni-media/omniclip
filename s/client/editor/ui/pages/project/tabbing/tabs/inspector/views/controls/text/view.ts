
import {shadow, useCss} from '@e280/sly'
import {html, TemplateResult} from 'lit'
import {TextStyleOptions} from 'pixi.js'
import {Item, Kind} from '@omnimedia/omnitool'

import styleCss from './style.css.js'
import {TagControls} from '../tags/view.js'
import {controlsStyles} from '../styles.css.js'
import {FiltersControls} from '../filters/view.js'
import {renderFontDetails} from './details/font.js'
import {renderFillDetails} from './details/fill.js'
import {renderLayoutDetails} from './details/layout.js'
import {renderStrokeDetails} from './details/stroke.js'
import {AnimationsControls} from '../animations/view.js'
import themeCss from '../../../../../../../../../theme.css.js'
import {renderMultilineDetails} from './details/multiline.js'
import {renderDropShadowDetails} from './details/dropshadow.js'
import {renderVisualProperties} from '../visual-properties.js'
import {ItemControlTabs, itemControlTabsCss} from '../control-tabs.js'
import addSvg from '../../../../../../../../icons/gravity-ui/add.svg.js'
import {EditorContext} from '../../../../../../../../../context/context.js'
import {TEXT_STYLE_DEFAULTS, TEXT_STYLE_OPTIONS} from '../../../../edit/constants.js'

import '@awesome.me/webawesome/dist/components/details/details.js'

export type TextDetailsProps = {
	style: Required<TextStyleOptions>
	options: typeof TEXT_STYLE_OPTIONS
	update: (v: TextStyleOptions) => void
}

export const TextControls = shadow((context: EditorContext, item: Item.Text | Item.Caption) => {
	useCss(themeCss, controlsStyles, itemControlTabsCss, styleCss)

	const session = context.session
	const options = TEXT_STYLE_OPTIONS
	const defaults = TEXT_STYLE_DEFAULTS

	const renderTextControls = (props: TextDetailsProps): TemplateResult => {
		return html`
			<div class="visual-properties text-style-controls">
				${item.kind === Kind.Text ? html`
					<div class="content-field">
						<label for="content-input"><wa-icon name="align-left"></wa-icon>Content</label>
						<textarea
							id="content-input"
							class="text-input"
							.value=${item.content}
							@input=${(e: Event) => session.edit(o => o.set<Item.Text>(item.id, {
								content: (e.target as HTMLTextAreaElement).value,
							}))}
						></textarea>
					</div>
				` : null}
				${renderFontDetails(props)}
				${renderFillDetails(props)}
				${renderMultilineDetails(props)}
				${renderDropShadowDetails(props)}
				${renderLayoutDetails(props)}
				${renderStrokeDetails(props)}
			</div>
		`
	}

	const otherControls = renderVisualProperties(context, item)
	const styleItem = session.index.getItemMaybe<Item.TextStyle>(item.styleId)

	if(!styleItem) {
		const textControls = renderTextControls({style: defaults, options, update: () => {}})
		return html`
			${ItemControlTabs({
				properties: html`
					<div>
						<button
							@click=${() => session.edit(o => {
								const style = o.textStyle({})
								o.set<Item.Text | Item.Caption>(item.id, {styleId: style.id})
							})}
							class=create-styles
						>
							create styles ${addSvg}
						</button>
						<div class=disabled>${textControls}</div>
						<div>${otherControls}</div>
					</div>
					${TagControls(context, item.id)}
				`,
				effects: html`
					${FiltersControls(context, item)}
					${AnimationsControls(context, item)}
				`,
			})}
		`
	}

	const style = styleItem.style

	const textControls = renderTextControls({
		style: {...defaults, ...(style ?? {})},
		options,
		update: (style) => session.edit(o => o.set<Item.TextStyle>(styleItem.id, {style: {...styleItem.style, ...style}}))
	})

	return html`
		${ItemControlTabs({
			properties: html`
				${textControls}
				${otherControls}
				${TagControls(context, item.id)}
			`,
			effects: html`
				${FiltersControls(context, item)}
				${AnimationsControls(context, item)}
			`,
		})}
	`
})
