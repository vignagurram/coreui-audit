import { useState } from 'react'
import DoDont from '../../docs/DoDont'
import Textarea from './Textarea'

export default {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A multi-line text field for longer text. Set `maxLength` and pass `value` to show a character counter.\n\n**Accessibility:** same label, hint and error rules as Input.',
      },
    },
  },
}

const CounterDemo = () => {
  const [value, setValue] = useState('Prefers email over phone.')
  return (
    <Textarea
      label="Notes"
      hint="Optional."
      maxLength={200}
      value={value}
      onChange={(event) => setValue(event.target.value)}
    />
  )
}

export const Default = { args: { label: 'Notes', hint: 'Optional.' } }

export const States = {
  render: () => (
    <div className="ds-docs-stack">
      <CounterDemo />
      <Textarea label="Error" error="Use 200 characters or fewer." defaultValue="Too long" />
      <Textarea label="Read-only" readOnly defaultValue="Fixed text" />
      <Textarea label="Disabled" disabled defaultValue="Not editable" />
    </div>
  ),
}

export const Usage = {
  render: () => (
    <DoDont
      doText="Use a textarea when the answer may be longer than a sentence."
      doExample={<Textarea label="Notes" />}
      dontText="Do not use a textarea for short values such as a name. Use an Input."
      dontExample={<Textarea label="Full name" rows={1} />}
    />
  ),
}
