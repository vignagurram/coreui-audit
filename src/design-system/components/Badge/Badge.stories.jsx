import DoDont from '../../docs/DoDont'
import Badge from './Badge'

export default {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Active', variant: 'primary' },
  parameters: {
    docs: {
      description: {
        component:
          'A short status label. The meaning is always in the word, so people who cannot tell the colours apart still understand it.\n\n**Accessibility:** text contrast is above 7:1 on every variant.',
      },
    },
  },
}

export const Default = {}

export const Variants = {
  render: () => (
    <div className="ds-docs-row">
      <Badge variant="neutral">Invited</Badge>
      <Badge variant="primary">Active</Badge>
      <Badge variant="danger">Suspended</Badge>
    </div>
  ),
}

export const Usage = {
  render: () => (
    <DoDont
      doText="Use one or two words that say the state."
      doExample={<Badge variant="danger">Suspended</Badge>}
      dontText="Do not use a badge with no text, such as a coloured dot. Colour alone is not enough."
      dontExample={<Badge variant="danger">{'\u00A0'}</Badge>}
    />
  ),
}
