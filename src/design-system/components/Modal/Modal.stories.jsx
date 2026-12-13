import { useState } from 'react'
import DoDont from '../../docs/DoDont'
import Button from '../Button/Button'
import Modal from './Modal'

export default {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A dialog for a decision or a short task that needs attention before the person continues. It is built on the native `<dialog>` element.\n\n**Accessibility:** focus stays inside the dialog, Escape closes it, and focus returns to the button that opened it. The title names the dialog.\n\n**When to use:** confirming an action that cannot be undone. Do not use it for long forms.',
      },
    },
  },
}

const ModalDemo = () => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Reset to sample data
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Reset to sample data?"
        actions={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setOpen(false)}>
              Reset users
            </Button>
          </>
        }
      >
        This removes every user you added or imported. It cannot be undone.
      </Modal>
    </>
  )
}

export const Default = { render: () => <ModalDemo /> }

export const Usage = {
  render: () => (
    <DoDont
      doText="Name the buttons after what they do, and put the safe choice first."
      doExample={
        <div className="ds-docs-row">
          <Button variant="secondary">Cancel</Button>
          <Button variant="danger">Reset users</Button>
        </div>
      }
      dontText="Do not use Yes and No, which make people re-read the question."
      dontExample={
        <div className="ds-docs-row">
          <Button variant="secondary">No</Button>
          <Button variant="danger">Yes</Button>
        </div>
      }
    />
  ),
}
