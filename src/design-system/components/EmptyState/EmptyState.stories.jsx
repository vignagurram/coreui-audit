import DoDont from '../../docs/DoDont'
import Button from '../Button/Button'
import EmptyState from './EmptyState'

export default {
  title: 'Components/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  args: {
    title: 'There are no users yet',
    children: 'Add a person, import a file, or restore the sample data.',
  },
  parameters: {
    docs: {
      description: {
        component:
          'Shown when there is nothing to display, for example an empty table or a search with no results. Say what is missing and offer the next step.',
      },
    },
  },
}

export const Default = {}

export const Variants = {
  render: () => (
    <div className="ds-docs-stack">
      <EmptyState title="There are no users yet" action={<Button>Add the first user</Button>}>
        Add a person, import a file, or restore the sample data.
      </EmptyState>
      <EmptyState
        title="No users match “zzzz”"
        action={<Button variant="secondary">Clear the search</Button>}
      >
        Check the spelling, or search for something else.
      </EmptyState>
    </div>
  ),
}

export const Usage = {
  render: () => (
    <DoDont
      doText="Explain why it is empty and give a button for the next step."
      doExample={
        <EmptyState
          title="No users match “zzzz”"
          action={<Button variant="secondary">Clear the search</Button>}
        />
      }
      dontText="Do not leave a blank area or a bare “No data” message."
      dontExample={<p>No data</p>}
    />
  ),
}
