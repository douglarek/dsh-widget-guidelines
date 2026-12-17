/** On-demand design guidance returned by the widget_guidelines tool. */
import { readFileSync } from 'node:fs'

/** The module keys accepted by widget_guidelines, in stable order. */
export const WIDGET_MODULES = ['diagram', 'mockup', 'interactive', 'chart', 'art', 'html']

function load(name) {
  return readFileSync(new URL(`./guidelines/${name}.md`, import.meta.url), 'utf8').trim()
}

const CORE = load('core')
const MODULE_GUIDES = Object.fromEntries(WIDGET_MODULES.map(name => [name, load(name)]))

/**
 * Accept the three shapes the tool schema allows: an array of names, a JSON
 * encoded array, or a comma/whitespace separated string. Unknown names are
 * reported so the caller can tell the model what to try next.
 * @param {unknown} value
 * @returns {{ modules: string[], unknown: string[] }}
 */
export function parseModules(value) {
  let items = []
  if (Array.isArray(value)) {
    items = value
  } else if (typeof value === 'string') {
    const text = value.trim()
    if (text.startsWith('[')) {
      try {
        const parsed = JSON.parse(text)
        if (Array.isArray(parsed)) items = parsed
      } catch {
        items = text.split(/[\s,]+/)
      }
    } else {
      items = text.split(/[\s,]+/)
    }
  } else if (value !== undefined && value !== null) {
    items = [value]
  }

  const modules = []
  const unknown = []
  for (const item of items) {
    if (typeof item !== 'string') continue
    const name = item.trim().toLowerCase()
    if (name === '') continue
    if (WIDGET_MODULES.includes(name)) {
      if (!modules.includes(name)) modules.push(name)
    } else if (!unknown.includes(name)) {
      unknown.push(name)
    }
  }
  return { modules, unknown }
}

/**
 * Build the Markdown guidance for the requested modules. The core design
 * system is always included; module sections are appended once each.
 * @param {string[]} modules
 * @param {string[]} unknown
 * @returns {string}
 */
export function buildGuidelines(modules = [], unknown = []) {
  const sections = [CORE]
  for (const name of modules) {
    if (WIDGET_MODULES.includes(name)) sections.push(MODULE_GUIDES[name])
  }
  if (modules.length === 0) {
    sections.push(
      '## Module not loaded\n\n'
      + `Choose at least one module for the picture you are about to draw: ${WIDGET_MODULES.join(', ')}. `
      + 'Call `widget_guidelines` again with the module that fits, then put the widget in a fenced `widget` block in your reply.',
    )
  }
  if (unknown.length > 0) {
    sections.push(
      `## Unknown module names\n\nIgnored: ${unknown.join(', ')}. Valid modules: ${WIDGET_MODULES.join(', ')}.`,
    )
  }
  return sections.join('\n\n')
}
