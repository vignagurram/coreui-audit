import DoDont from '../../docs/DoDont'
import IconButton from '../Button/IconButton'
import Input from './Input'

export default {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: { label: 'Full name' },
  parameters: {
    docs: {
      description: {
        component:
          'A single-line text field. It always has a visible label. Put the expected format in `hint`, not in a placeholder, so the text stays visible once the field is filled.\n\n**Accessibility:** the label, hint and error are linked to the field, `aria-invalid` is set when there is an error, and the border has at least 3:1 contrast.',
      },
    },
  },
}

export const Default = {}

export const States = {
  render: () => (
    <div className="ds-docs-stack">
      <Input label="Default" />
      <Input label="With hint" hint="Use your work email, for example name@company.com." />
      <Input label="Required" required />
      <Input
        label="Error"
        error="Enter an email address like name@company.com."
        defaultValue="nope"
      />
      <Input label="Read-only" readOnly defaultValue="U-013" />
      <Input label="Disabled" disabled defaultValue="Not editable" />
      <Input label="File" type="file" />
      <Input
        label="With a button"
        type="password"
        suffix={
          <IconButton
            label="Show password"
            icon="eye"
            className="ds-input-group__button"
            aria-pressed="false"
          />
        }
      />
    </div>
  ),
}

export const Usage = {
  render: () => (
    <DoDont
      doText="Keep the label visible and put the format in the hint."
      doExample={<Input label="Email address" hint="For example name@company.com." />}
      dontText="Do not use a placeholder as the label. It disappears when someone types."
      dontExample={<Input label="Email address" placeholder="Email address" />}
    />
  ),
}
