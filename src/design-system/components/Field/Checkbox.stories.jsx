import DoDont from '../../docs/DoDont'
import Checkbox from './Checkbox'

export default {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { label: 'Activate this user now' },
  parameters: {
    docs: {
      description: {
        component:
          'A checkbox for a yes or no choice that is saved with the form. The whole label is clickable.\n\n**Accessibility:** the box is 24px, its border has at least 3:1 contrast, and the checked state is shown by a tick as well as by colour.',
      },
    },
  },
}

export const Default = {}

export const States = {
  render: () => (
    <div className="ds-docs-stack">
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="With a hint" hint="If this is off, the user is added as Invited." />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled and checked" disabled defaultChecked />
    </div>
  ),
}

export const Usage = {
  render: () => (
    <DoDont
      doText="Write the label so that checking the box means yes."
      doExample={<Checkbox label="Send a welcome email" />}
      dontText="Do not write negative labels such as “Do not send email”. They cause mistakes."
      dontExample={<Checkbox label="Do not send a welcome email" />}
    />
  ),
}
