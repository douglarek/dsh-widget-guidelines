/** Host half: the widget_guidelines tool. Inline rendering is the Client fence layer. */
import { buildGuidelines, parseModules, WIDGET_MODULES } from './guidelines.js'

export const name = 'widget-guidelines'
export const inject = ['tools']

const MODULE_CHOICES = WIDGET_MODULES.join(', ')

const widgetGuidelinesTool = {
  name: 'widget_guidelines',
  description:
    'Load the design rules for inline SVG widgets. Call before your first fenced `widget` block, '
    + 'and again with a different module when the next picture needs it. '
    + 'Returns concise guidance for the requested modules in one result.',
  parameters: {
    type: 'object',
    properties: {
      modules: {
        description:
          `Modules to load: ${MODULE_CHOICES}. Pass an array (preferred), a JSON array string, or a comma-separated string.`,
        oneOf: [
          { type: 'array', items: { type: 'string', enum: WIDGET_MODULES } },
          { type: 'string' },
        ],
      },
    },
    required: ['modules'],
  },
  output: {
    schema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        type: { type: 'string', const: 'widget_guidelines_result' },
        modules: { type: 'array', items: { type: 'string' } },
        content: { type: 'string' },
      },
      required: ['type', 'modules', 'content'],
    },
    render(_args, value) {
      return [{ type: 'text', text: value.content }]
    },
  },
  async execute(args) {
    if (args === null || typeof args !== 'object' || Array.isArray(args)) {
      throw new Error(`widget_guidelines expects an object with "modules": one or more of ${MODULE_CHOICES}.`)
    }
    if (args.modules === undefined || args.modules === null) {
      throw new Error(`widget_guidelines requires "modules": one or more of ${MODULE_CHOICES}.`)
    }
    const { modules, unknown } = parseModules(args.modules)
    const content = buildGuidelines(modules, unknown)
    return { type: 'widget_guidelines_result', modules, content }
  },
  isConcurrencySafe() {
    return true
  },
  guidance: {
    order: 'TOOL_WEB_FETCH',
    text:
      'When a picture would explain something better than words, load the design rules for it with widget_guidelines '
      + '(modules: diagram, mockup, interactive, chart, art, html; load another module when the next picture needs it). '
      + 'Then put the widget directly in your reply as a fenced code block whose language is `widget` '
      + '(or `svg` for a static SVG), containing either one static SVG fragment or one HTML fragment. '
      + 'Load the html module for real interactivity or rich HTML/CSS/JS; it runs in a sandboxed iframe. '
      + 'You may set the card title in the fence meta: '
      + 'widget title="Short title" (otherwise the SVG <title> is used). '
      + 'The app replaces that fenced block with a titled, theme-aware card in your reply. '
      + 'Use the documented theme tokens and built-in classes — never hardcoded theme colours. '
      + 'Keep explanations in the normal reply text around the fence, not inside the SVG. '
      + 'The fence is rendered when the reply settles; if it shows a fallback or an error, fix the SVG in a later reply.',
    retirement: 'widget_guidelines is no longer available, so its visual-widget guidance no longer applies.',
  },
}

/**
 * Register the guidance tool. Guidance rides this registration, so it is
 * rendered only while the tool is available to the viewing scope.
 * @param {import('@deepseek-ai/cordis').Context} ctx
 */
export function apply(ctx) {
  ctx.tools.register(widgetGuidelinesTool)
}
