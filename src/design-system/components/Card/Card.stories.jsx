import DoDont from '../../docs/DoDont'
import Button from '../Button/Button'
import Card from './Card'

export default {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'User details',
    description: 'Fields marked required must be filled in.',
    children: 'Card content goes here.',
  },
  parameters: {
    docs: {
      description: {
        component:
          'A titled surface that groups related content. The title is a real heading (level 2 by default) that names the section for screen reader users.\n\n**When to use:** group content that belongs together, such as a form, a chart or a table. Do not nest cards inside cards.\n\n**Accessibility:** use `headingLevel` so the heading order stays logical.',
      },
    },
  },
}

export const Default = {}

export const Variants = {
  render: () => (
    <div className="ds-docs-stack">
      <Card title="With actions" actions={<Button size="sm">Edit</Button>}>
        Actions sit at the right of the title.
      </Card>
      <Card>A card without a title.</Card>
      <Card narrow title="Narrow" description="Limited to the form width.">
        Use for forms, so lines do not stretch across wide screens.
      </Card>
    </div>
  ),
}

export const Usage = {
  render: () => (
    <DoDont
      doText="Give each card a short title that says what is inside."
      doExample={<Card title="Recently active users">Table</Card>}
      dontText="Do not put a card inside another card. Use headings and spacing instead."
      dontExample={
        <Card title="Outer">
          <Card title="Inner">Nested</Card>
        </Card>
      }
    />
  ),
}
