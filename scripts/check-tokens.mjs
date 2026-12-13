// Checks every text/background and graphic/background pair in the design tokens
// against WCAG AA, and writes the result to audit/after/token-contrast.json.
// Run with: npm run tokens:check

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { MIN_GRAPHIC, MIN_TEXT, contrastRatio } from '../src/design-system/contrast.mjs'

const tokensPath = new URL('../src/design-system/styles/_tokens.scss', import.meta.url)
const source = readFileSync(tokensPath, 'utf8')

const colours = {}
for (const match of source.matchAll(/^\$color-([a-z-]+):\s*(#[0-9a-fA-F]{6});/gm)) {
  colours[match[1]] = match[2]
}
// Aliases such as $color-accent: $color-focus;
for (const match of source.matchAll(/^\$color-([a-z-]+):\s*\$color-([a-z-]+);/gm)) {
  colours[match[1]] = colours[match[2]]
}

const SURFACES = ['page-bg', 'card-bg', 'input-bg']

// [foreground, backgrounds, minimum ratio, what it is used for]
const RULES = [
  [
    'text-primary',
    [...SURFACES, 'surface-hover', 'primary', 'primary-hover', 'danger', 'danger-hover'],
    MIN_TEXT,
    'text',
  ],
  ['text-secondary', [...SURFACES, 'surface-hover'], MIN_TEXT, 'text'],
  ['text-muted', [...SURFACES, 'surface-hover'], MIN_TEXT, 'text'],
  ['link', [...SURFACES, 'surface-hover'], MIN_TEXT, 'link text'],
  ['danger-text', SURFACES, MIN_TEXT, 'error text'],
  ['border', SURFACES, MIN_GRAPHIC, 'control borders'],
  ['focus', SURFACES, MIN_GRAPHIC, 'focus ring and chart lines'],
  ['accent', ['card-bg'], MIN_GRAPHIC, 'chart lines and progress fill'],
  ['danger-text', ['card-bg'], MIN_GRAPHIC, 'chart target line'],
]

const results = []
for (const [fg, backgrounds, minimum, use] of RULES) {
  for (const bg of backgrounds) {
    if (!colours[fg] || !colours[bg]) throw new Error(`Unknown token in rule: ${fg} on ${bg}`)
    const ratio = contrastRatio(colours[fg], colours[bg])
    results.push({
      foreground: fg,
      background: bg,
      use,
      ratio: Number(ratio.toFixed(2)),
      minimum,
      pass: ratio >= minimum,
    })
  }
}

const failures = results.filter((r) => !r.pass)
for (const r of results) {
  const mark = r.pass ? 'PASS' : 'FAIL'
  console.log(
    `${mark}  ${r.foreground} on ${r.background}: ${r.ratio}:1 (needs ${r.minimum}:1, ${r.use})`,
  )
}

mkdirSync(new URL('../audit/after/', import.meta.url), { recursive: true })
writeFileSync(
  new URL('../audit/after/token-contrast.json', import.meta.url),
  JSON.stringify({ checked: results.length, failed: failures.length, results }, null, 2) + '\n',
)

console.log(`\n${results.length} pairs checked, ${failures.length} failed.`)
process.exit(failures.length > 0 ? 1 : 0)
