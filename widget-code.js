/**
 * Standalone SVG-widget validation rules, kept for tests and for hosts that
 * want to lint a candidate before rendering. The Client applies its own
 * DOM-based sanitizer too; keep the allowed element list in sync with client.js.
 */

export const MAX_WIDGET_CODE = 200_000
export const MAX_WIDGET_TITLE = 120

/** Lower-case SVG local names allowed through this static-widget stage. */
export const ALLOWED_SVG_ELEMENTS = new Set([
  'svg', 'g', 'defs', 'title', 'desc', 'path', 'rect', 'circle', 'ellipse',
  'line', 'polyline', 'polygon', 'text', 'tspan', 'textpath', 'marker',
  'pattern', 'clippath', 'mask', 'lineargradient', 'radialgradient', 'stop',
  'use', 'symbol',
])

const DISALLOWED_HINTS = new Map([
  ['script', 'script elements are not allowed'],
  ['style', 'style elements are not allowed; use the built-in classes and presentation attributes'],
  ['foreignobject', 'foreignObject is not allowed'],
  ['iframe', 'iframe is not allowed'],
  ['object', 'object is not allowed'],
  ['embed', 'embed is not allowed'],
  ['form', 'form is not allowed'],
  ['html', 'document wrapper elements are not allowed'],
  ['head', 'document wrapper elements are not allowed'],
  ['body', 'document wrapper elements are not allowed'],
  ['link', 'external resources are not allowed'],
  ['image', 'image elements and external resources are not allowed'],
  ['a', 'links are not allowed in a widget'],
  ['video', 'video is not allowed'],
  ['audio', 'audio is not allowed'],
  ['animate', 'animation elements are not allowed'],
  ['animatetransform', 'animation elements are not allowed'],
  ['animatemotion', 'animation elements are not allowed'],
  ['set', 'animation elements are not allowed'],
])

function addError(errors, message) {
  if (!errors.includes(message)) errors.push(message)
}

/** Every url(...) value in an SVG attribute must point at a local fragment. */
function hasExternalUrl(value) {
  for (const match of value.matchAll(/url\s*\(\s*(['"]?)([^'")]+)\1\s*\)/gi)) {
    if (!match[2].trim().startsWith('#')) return true
  }
  return false
}

/**
 * Validate one { title, widget_code } widget argument object.
 * @param {unknown} args
 * @returns {{ errors: string[], warnings: string[], title: string, code: string }}
 */
export function validateShowWidget(args) {
  const errors = []
  const warnings = []
  const input = typeof args === 'object' && args !== null && !Array.isArray(args)
    ? args
    : {}

  const title = typeof input.title === 'string' ? input.title.trim() : ''
  if (title === '') addError(errors, 'title is required and must be a non-empty string.')
  else if (title.length > MAX_WIDGET_TITLE) addError(errors, `title must be at most ${MAX_WIDGET_TITLE} characters.`)

  if (typeof input.widget_code !== 'string' || input.widget_code.trim() === '') {
    addError(errors, 'widget_code is required and must be a non-empty SVG fragment.')
    return { errors, warnings, title, code: '' }
  }

  const code = input.widget_code.trim()
  if (code.length > MAX_WIDGET_CODE) {
    addError(errors, `widget_code is too long (${code.length} characters; limit ${MAX_WIDGET_CODE}).`)
  }
  if (!/^<svg(?=\s|>)/i.test(code)) {
    addError(errors, 'widget_code must start with a single <svg> root element.')
  }
  if (!/<\/svg\s*>$/.test(code)) {
    addError(errors, 'widget_code must end with </svg>.')
  }
  if (/<!DOCTYPE|<!ENTITY/i.test(code)) {
    addError(errors, 'DOCTYPE and entity declarations are not allowed.')
  }
  if (/<!--/.test(code)) {
    warnings.push('SVG comments are dropped; prefer no comments.')
  }

  const withoutComments = code.replace(/<!--[\s\S]*?-->/g, '')
  const svgOpens = (withoutComments.match(/<svg(?=\s|>|\/)/gi) ?? []).length
  if (svgOpens !== 1) {
    addError(errors, `widget_code must contain exactly one <svg> element (found ${svgOpens}).`)
  }

  const opening = withoutComments.match(/^<svg\b[^>]*>/i)?.[0] ?? ''
  const viewBoxMatch = opening.match(/\bviewbox\s*=\s*(?:"([^"]*)"|'([^']*)')/i)
  if (viewBoxMatch === null) {
    addError(errors, 'the <svg> root must declare viewBox="0 0 W H".')
  } else {
    const raw = viewBoxMatch[1] ?? viewBoxMatch[2] ?? ''
    const parts = raw.trim().split(/[\s,]+/)
    const nums = parts.map(Number)
    const valid = parts.length === 4
      && parts.every(part => /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(part))
      && nums.every(Number.isFinite)
      && nums[2] > 0 && nums[3] > 0
    if (!valid) {
      addError(errors, 'viewBox must contain four finite numbers with positive width and height.')
    } else if (nums[2] > 4000 || nums[3] > 4000) {
      addError(errors, 'viewBox is too large; keep at most 4000 units on each axis.')
    }
  }

  const scanned = withoutComments
    .replace(/<\?[\s\S]*?\?>/g, '')
    .replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '')
  for (const match of scanned.matchAll(/<\s*\/?\s*([A-Za-z][\w:.-]*)/g)) {
    const tag = match[1].toLowerCase()
    if (ALLOWED_SVG_ELEMENTS.has(tag)) continue
    addError(errors, DISALLOWED_HINTS.get(tag) ?? `<${match[1]}> is not allowed; use static SVG elements only.`)
  }

  for (const match of scanned.matchAll(/([A-Za-z_][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    const name = match[1].toLowerCase()
    const value = match[2] ?? match[3] ?? ''
    if (name.startsWith('on')) {
      addError(errors, `event attribute ${match[1]} is not allowed.`)
    }
    if (name === 'src') {
      addError(errors, 'src attributes are not allowed.')
    }
    if (name === 'style') {
      addError(errors, 'style attributes are not allowed; use presentation attributes and the built-in classes instead.')
    }
    if (name === 'xml:base') {
      addError(errors, 'xml:base is not allowed; use local #id references only.')
    }
    if (name === 'href' || name === 'xlink:href' || name.endsWith(':href')) {
      if (!value.trim().startsWith('#')) {
        addError(errors, 'href values must reference a local #id; external resources are not allowed.')
      }
    }
    if (/javascript:|vbscript:/i.test(value)) {
      addError(errors, 'javascript: and vbscript: URLs are not allowed.')
    }
    if (hasExternalUrl(value)) {
      addError(errors, 'url(...) may only reference a local #id.')
    }
    if (/data\s*:/i.test(value) && name !== 'data-testid') {
      // No supported element needs data URLs; rejecting attribute values keeps
      // the no-external-resource rule simple.
      addError(errors, 'data: URLs are not allowed.')
    }
  }

  if (!/<title[\s>]/i.test(scanned) || !/<desc[\s>]/i.test(scanned)) {
    warnings.push('Add <title> and <desc> before the drawing so the widget has an accessible name and summary.')
  }
  if (!/\brole\s*=\s*["']img["']/i.test(opening)) {
    warnings.push('Add role="img" to the <svg> root.')
  }

  return { errors, warnings, title, code }
}
