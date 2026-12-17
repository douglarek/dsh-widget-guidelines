import test from 'node:test'
import assert from 'node:assert/strict'
import { validateShowWidget } from '../widget-code.js'
import { buildGuidelines, parseModules, WIDGET_MODULES } from '../guidelines.js'

const goodSvg = `<svg viewBox="0 0 680 120" width="100%" role="img" font-family="var(--font-sans)">
  <title>Token flow</title>
  <desc>Two boxes joined by an arrow.</desc>
  <defs>
    <marker id="arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5"/>
    </marker>
  </defs>
  <g class="c-blue">
    <rect x="40" y="40" width="180" height="56" rx="10" fill="var(--node-bg)" stroke="var(--node-border)" stroke-width="0.5"/>
    <text x="130" y="68" text-anchor="middle" dominant-baseline="central" class="th">Token sequence</text>
  </g>
  <line class="arr" x1="220" y1="68" x2="260" y2="68"/>
</svg>`

test('accepts a well-formed static SVG', () => {
  const result = validateShowWidget({ title: 'Token flow', widget_code: goodSvg })
  assert.deepEqual(result.errors, [])
  assert.deepEqual(result.warnings, [])
})

test('accepts local id references and the use element', () => {
  const svg = goodSvg.replace('</svg>', '<use href="#arrowhead"/></svg>')
  assert.deepEqual(validateShowWidget({ title: 'Reuse', widget_code: svg }).errors, [])
})

test('rejects bad titles and document wrappers', () => {
  assert.ok(validateShowWidget({ title: '   ', widget_code: goodSvg }).errors.length > 0)
  assert.ok(validateShowWidget({ title: 'x'.repeat(200), widget_code: goodSvg }).errors.length > 0)
  assert.ok(validateShowWidget({ title: 'Doc', widget_code: `<!DOCTYPE html><html>${goodSvg}</html>` }).errors.length > 0)
})

test('rejects script, style, images, links, handlers, external URLs, and inline styles', () => {
  const cases = [
    ['script', goodSvg.replace('</svg>', '<script>alert(1)</script></svg>')],
    ['style element', goodSvg.replace('</svg>', '<style>rect{fill:red}</style></svg>')],
    ['inline style', goodSvg.replace('<rect ', '<rect style="fill:red" ')],
    ['event handler', goodSvg.replace('<rect ', '<rect onload="x()" ')],
    ['image element', goodSvg.replace('</svg>', '<image href="#a"/></svg>')],
    ['anchor', goodSvg.replace('</svg>', '<a href="https://example.com">x</a></svg>')],
    ['external href', goodSvg.replace('<use href="#arrowhead"/>', '').replace('</svg>', '<use href="https://example.com/a.svg#x"/></svg>')],
    ['external url()', goodSvg.replace('fill="var(--node-bg)"', 'fill="url(https://example.com/a.svg#x)"')],
    ['data URL', goodSvg.replace('fill="var(--node-bg)"', 'fill="url(data:image/png;base64,AAAA)"')],
    ['foreignObject', goodSvg.replace('</svg>', '<foreignObject><div>hi</div></foreignObject></svg>')],
    ['position fixed', goodSvg.replace('<rect ', '<rect style="position:fixed" ')],
  ]
  for (const [name, code] of cases) {
    const result = validateShowWidget({ title: name, widget_code: code })
    assert.ok(result.errors.length > 0, `${name} should be rejected`)
  }
})

test('rejects malformed roots, duplicate roots, and missing or invalid viewBox', () => {
  assert.ok(validateShowWidget({ title: 'No svg', widget_code: 'not svg' }).errors.length > 0)
  assert.ok(validateShowWidget({ title: 'Two svg', widget_code: `${goodSvg}${goodSvg}` }).errors.length > 0)
  assert.ok(validateShowWidget({ title: 'No viewBox', widget_code: goodSvg.replace('viewBox="0 0 680 120"', '') }).errors.length > 0)
  assert.ok(validateShowWidget({ title: 'Zero width', widget_code: goodSvg.replace('viewBox="0 0 680 120"', 'viewBox="0 0 0 120"') }).errors.length > 0)
  assert.ok(validateShowWidget({ title: 'Bad viewBox', widget_code: goodSvg.replace('viewBox="0 0 680 120"', 'viewBox="0 0 680"') }).errors.length > 0)
  assert.ok(validateShowWidget({ title: 'No close', widget_code: goodSvg.replace('</svg>', '') }).errors.length > 0)
})

test('warns, without rejecting, about missing accessibility furniture', () => {
  const bare = `<svg viewBox="0 0 680 120" width="100%"><rect x="40" y="40" width="100" height="40" rx="8" fill="var(--viz-series-1)"/></svg>`
  const result = validateShowWidget({ title: 'Bare', widget_code: bare })
  assert.deepEqual(result.errors, [])
  assert.equal(result.warnings.length, 2)
})

test('parseModules accepts arrays, JSON strings, and comma lists', () => {
  assert.deepEqual(parseModules(['diagram', 'chart', 'diagram']), { modules: ['diagram', 'chart'], unknown: [] })
  assert.deepEqual(parseModules('diagram, chart'), { modules: ['diagram', 'chart'], unknown: [] })
  assert.deepEqual(parseModules('["diagram","art"]'), { modules: ['diagram', 'art'], unknown: [] })
  assert.deepEqual(parseModules(['DIAGRAM', 'nope']), { modules: ['diagram'], unknown: ['nope'] })
  assert.deepEqual(parseModules(null), { modules: [], unknown: [] })
})

test('buildGuidelines always includes core and only the requested modules', () => {
  const chart = buildGuidelines(['chart'])
  assert.match(chart, /^# DSH widget design system/)
  assert.match(chart, /# Chart module/)
  assert.doesNotMatch(chart, /# Art and illustration module/)
  assert.doesNotMatch(chart, /## Unknown module names/)

  const empty = buildGuidelines([], [])
  assert.match(empty, /## Module not loaded/)

  const unknown = buildGuidelines(['diagram'], ['pie'])
  assert.match(unknown, /Unknown module names/)
  assert.match(unknown, /pie/)
})

test('every advertised module has a guide', () => {
  for (const name of WIDGET_MODULES) {
    assert.match(buildGuidelines([name]), new RegExp(`# ${name === 'art' ? 'Art and illustration' : name[0].toUpperCase() + name.slice(1)} module`))
  }
})
