import DoDont from '../../docs/DoDont'
import Progress from './Progress'

export default {
  title: 'Components/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { value: 62, label: 'Storage used by Amelia Brooks' },
  parameters: {
    docs: {
      description: {
        component:
          'A bar showing a value from 0 to 100. All bars use one colour, because the length carries the meaning. The value is always written next to the bar.\n\n**Accessibility:** `label` is required and becomes the accessible name, with the value announced as a percentage.',
      },
    },
  },
}

export const Default = {}

export const States = {
  render: () => (
    <div className="ds-docs-stack">
      <Progress value={0} label="Empty" />
      <Progress value={45} label="Half full" />
      <Progress value={100} label="Full" />
    </div>
  ),
}

export const Usage = {
  render: () => (
    <DoDont
      doText="Use one colour for every bar, and name what it measures."
      doExample={<Progress value={74} label="Storage used by Isabel Ortega" />}
      dontText="Do not change the colour of a bar to show how big the value is. Length already does that."
      dontExample={<p>A 98% bar in red reads as a warning even when it is not one.</p>}
    />
  ),
}
