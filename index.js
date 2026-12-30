/**
 * Host half of the assistant text tone bundle.
 *
 * The Web server emits `webserver/index-inject` while rendering the application
 * page. Adding a style row there places the override in the page head without
 * adding a Client module.
 */

/** Assistant reply text color used in the dark theme. */
const ASSISTANT_TEXT_COLOR = 'rgb(190, 195, 202)'

const STYLE = `body[data-ds-dark-theme] [data-chat-flow-kind="assistant-step"] { --dsw-alias-label-primary: ${ASSISTANT_TEXT_COLOR}; }`

/** Plugin name used by Cordis diagnostics. */
export const name = 'assistant-text-tone'

/**
 * Inject the assistant text override into every served Web index.
 * @param {import('@deepseek-ai/cordis').Context} ctx Host context.
 */
export function apply(ctx) {
  ctx.on('webserver/index-inject', (table) => {
    table.push({ kind: 'style', text: STYLE })
  })
}
