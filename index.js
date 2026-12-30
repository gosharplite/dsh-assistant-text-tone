/**
 * Host half of the assistant text tone bundle.
 *
 * The Web server emits `webserver/index-inject` while rendering the application
 * page. Adding a style row there places the override in the page head without
 * adding a Client module.
 */

import Schema from '@deepseek-ai/schemastery'

/** Default assistant reply text color used in the dark theme. */
const ASSISTANT_TEXT_COLOR = 'rgb(190, 195, 202)'

/** CSS color forms accepted for the reply text: hex, a color function, or a color name. */
const COLOR_PATTERN = /^(?:#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})|[a-zA-Z][a-zA-Z\d-]*\([\w\d.,%\s/+-]*\)|[a-zA-Z]+)$/

/** Plugin name used by Cordis diagnostics. */
export const name = 'assistant-text-tone'

/** Plugin configuration. */
export const Config = Schema.object({
  color: Schema.string()
    .default(ASSISTANT_TEXT_COLOR)
    .pattern(COLOR_PATTERN)
    .volatile()
    .description('CSS color of assistant reply text in the dark theme (default rgb(190, 195, 202)).'),
})

/**
 * Inject the assistant text override into every served Web index.
 * @param {import('@deepseek-ai/cordis').Context} ctx Host context.
 * @param {{ color: string }} config Plugin configuration.
 */
export function apply(ctx, config) {
  ctx.on('webserver/index-inject', (table) => {
    const style = `body[data-ds-dark-theme] [data-chat-flow-kind="assistant-step"] { --dsw-alias-label-primary: ${config.color.get()}; }`
    table.push({ kind: 'style', text: style })
  })
}
