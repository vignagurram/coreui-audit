import DoDont from '../../docs/DoDont'
import Select from './Select'

export default {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  args: { label: 'Team', options: ['Design', 'Engineering', 'Finance', 'Support'] },
  parameters: {
    docs: {
      description: {
        component:
          'A native select for choosing one option from a list of 4 to about 12. It uses the browser’s own menu, so it works with a keyboard, a screen reader and on touch screens.\n\n**Accessibility:** same label, hint and error rules as Input.',
      },
    },
  },
}

export const Default = {}

export const States = {
  render: () => (
    <div className="ds-docs-stack">
      <Select label="With a prompt" placeholder="Select a team" options={['Design', 'Support']} />
      <Select label="Required" required options={['Admin', 'Editor', 'Viewer']} />
      <Select
        label="Error"
        placeholder="Select a team"
        error="Select a team."
        options={['Design', 'Support']}
      />
      <Select label="Disabled" disabled options={['Design']} />
    </div>
  ),
}

export const Usage = {
  render: () => (
    <DoDont
      doText="Add a prompt such as “Select a team” when there is no sensible default."
      doExample={
        <Select label="Team" placeholder="Select a team" options={['Design', 'Support']} />
      }
      dontText="Do not preselect the first option when the person has not chosen. They may submit the wrong value."
      dontExample={<Select label="Team" options={['Design', 'Support']} />}
    />
  ),
}
