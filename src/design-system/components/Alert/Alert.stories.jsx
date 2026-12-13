import DoDont from '../../docs/DoDont'
import Alert from './Alert'

export default {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: {
    variant: 'info',
    title: 'Demo sign-in',
    children: 'Any valid email and an 8 character password works.',
  },
  parameters: {
    docs: {
      description: {
        component:
          'A message about the result of an action. Use **success** after something worked, **danger** when something went wrong, and **info** for neutral guidance.\n\n**Accessibility:** danger alerts are announced at once (`role="alert"`); info and success alerts are announced politely (`role="status"`). Every alert has an icon and a title, so colour is never the only signal.',
      },
    },
  },
}

export const Default = {}

export const Variants = {
  render: () => (
    <div className="ds-docs-stack">
      <Alert variant="info" title="Info">
        A neutral message.
      </Alert>
      <Alert variant="success" title="3 users imported from users.csv" />
      <Alert variant="danger" title="Nothing was imported">
        <ul>
          <li>Row 2: Enter an email address like name@company.com.</li>
          <li>Row 3: Role must be one of: Admin, Editor, Viewer.</li>
        </ul>
      </Alert>
    </div>
  ),
}

export const Usage = {
  render: () => (
    <DoDont
      doText="Say what happened and what to do next."
      doExample={
        <Alert variant="danger" title="The file could not be read">
          Save it again as a CSV file, then choose it again.
        </Alert>
      }
      dontText="Do not show only an error code or a vague message."
      dontExample={<Alert variant="danger" title="Error 500" />}
    />
  ),
}
