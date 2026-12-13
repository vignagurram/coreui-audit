import { contrastRatio } from '../contrast.mjs'
import './docs.scss'

export default {
  title: 'Foundations/Tokens',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The design tokens: colours, type sizes, spacing and radius. They are defined once in `src/design-system/styles/_tokens.scss`, published as CSS custom properties (`--ds-…`), and checked for WCAG AA contrast by `npm run tokens:check`.',
      },
    },
  },
}

const COLOURS = [
  ['page-bg', 'Page background'],
  ['card-bg', 'Cards and panels'],
  ['input-bg', 'Inputs, table headers, dividers'],
  ['primary', 'Primary actions, selected items'],
  ['primary-hover', 'Primary hover'],
  ['danger', 'Destructive actions'],
  ['danger-hover', 'Destructive hover'],
  ['danger-text', 'Error text and error borders'],
  ['focus', 'Focus ring'],
  ['accent', 'Chart lines and progress fills'],
  ['text-primary', 'Headings and body text'],
  ['text-secondary', 'Supporting text'],
  ['text-muted', 'Least important text'],
  ['link', 'Links'],
  ['border', 'Control borders'],
  ['surface-hover', 'Hover background'],
]

const readColour = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--ds-color-${name}`).trim()

export const Colour = {
  render: () => {
    const card = readColour('card-bg')
    return (
      <div className="ds-docs-grid">
        {COLOURS.map(([name, role]) => {
          const hex = readColour(name)
          return (
            <div key={name} className="ds-docs-swatch">
              <div
                className="ds-docs-swatch__chip"
                style={{ background: `var(--ds-color-${name})` }}
              />
              <strong>{name}</strong>
              <span>{hex}</span>
              <span>{role}</span>
              <span>{contrastRatio(hex, card).toFixed(2)}:1 against card background</span>
            </div>
          )
        })}
      </div>
    )
  },
}

const SIZES = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl']

export const Typography = {
  render: () => (
    <div className="ds-docs-stack">
      {SIZES.map((size) => (
        <div key={size}>
          <code>font-size-{size}</code>
          <p style={{ fontSize: `var(--ds-font-size-${size})` }}>
            Everyone who has access to this console
          </p>
        </div>
      ))}
    </div>
  ),
}

const SPACES = ['1', '2', '3', '4', '5', '6', '8', '10', '12', '16']

export const Spacing = {
  render: () => (
    <div className="ds-docs-stack">
      {SPACES.map((space) => (
        <div key={space} className="ds-docs-row">
          <code>space-{space}</code>
          <div className="ds-docs-bar" style={{ width: `var(--ds-space-${space})` }} />
        </div>
      ))}
    </div>
  ),
}

const RADII = ['sm', 'md', 'lg', 'xl', 'full']

export const Radius = {
  render: () => (
    <div className="ds-docs-row">
      {RADII.map((radius) => (
        <div key={radius} className="ds-docs-swatch">
          <div
            className="ds-docs-swatch__chip"
            style={{
              width: '96px',
              background: 'var(--ds-color-card-bg)',
              borderRadius: `var(--ds-radius-${radius})`,
            }}
          />
          <code>radius-{radius}</code>
        </div>
      ))}
    </div>
  ),
}
