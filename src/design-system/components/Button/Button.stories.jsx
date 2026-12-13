import DoDont from '../../docs/DoDont'
import Button from './Button'
import IconButton from './IconButton'

export default {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Save changes', variant: 'primary', size: 'md' },
  parameters: {
    docs: {
      description: {
        component:
          'A text button for an action. Use **primary** for the one main action on a screen, **secondary** for other actions, **danger** for actions that delete or cannot be undone, and **ghost** for low-emphasis actions. A button that shows only an icon must use `IconButton`, which requires a label.\n\n**Accessibility:** focus is always visible, the minimum height is 32px, and icon-only buttons are named by their `label`.',
      },
    },
  },
}

export const Default = {}

export const Variants = {
  render: () => (
    <div className="ds-docs-row">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
}

export const Sizes = {
  render: () => (
    <div className="ds-docs-row">
      <Button size="sm">Small (32px)</Button>
      <Button size="md">Medium (40px)</Button>
      <Button size="lg">Large (48px)</Button>
    </div>
  ),
}

export const States = {
  render: () => (
    <div className="ds-docs-row">
      <Button>Default</Button>
      <Button disabled>Disabled</Button>
      <Button loading>Saving</Button>
      <Button icon="download">With icon</Button>
      <IconButton label="Show password" icon="eye" />
    </div>
  ),
}

export const Usage = {
  render: () => (
    <div className="ds-docs-stack">
      <DoDont
        doText="Use one primary button per screen, and put it first."
        doExample={
          <div className="ds-docs-row">
            <Button>Add user</Button>
            <Button variant="secondary">Cancel</Button>
          </div>
        }
        dontText="Do not give two actions the same emphasis. People cannot tell which one is the main action."
        dontExample={
          <div className="ds-docs-row">
            <Button>Add user</Button>
            <Button>Cancel</Button>
          </div>
        }
      />
      <DoDont
        doText="Say what the button does with a verb and a noun."
        doExample={<Button>Delete user</Button>}
        dontText="Do not use vague labels such as OK or Submit."
        dontExample={<Button>OK</Button>}
      />
    </div>
  ),
}
