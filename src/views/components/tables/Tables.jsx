import { useState } from 'react'
import {
  Alert,
  Button,
  Card,
  DataTable,
  EmptyState,
  FormActions,
  IdentityCell,
  Input,
  Modal,
  PageHeader,
  Progress,
  Stack,
} from '../../../design-system'
import { logger } from '../../../app/logger.mjs'
import { PATHS } from '../../../app/navigation.mjs'
import { usePageTitle } from '../../../app/usePageTitle'
import { MAX_FILE_BYTES, importUsers, templateCsv } from '../../../app/usersImport.mjs'
import { StatusBadge, formatLastActive } from '../../../app/userUi'
import { addUsers, resetUsers, useUsers } from '../../../app/usersStore'

const COLUMNS = [
  {
    key: 'name',
    header: 'User',
    sortable: true,
    rowHeader: true,
    render: (user) => <IdentityCell name={user.name} detail={user.email} />,
  },
  { key: 'team', header: 'Team', sortable: true },
  { key: 'role', header: 'Role', sortable: true },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    render: (user) => <StatusBadge status={user.status} />,
  },
  {
    key: 'storageUsed',
    header: 'Storage used',
    sortable: true,
    render: (user) => <Progress value={user.storageUsed} label={`Storage used by ${user.name}`} />,
  },
  {
    key: 'lastActive',
    header: 'Last active',
    sortable: true,
    render: (user) => formatLastActive(user.lastActive),
  },
]

const MAX_SHOWN_PROBLEMS = 5

const compare = (a, b, key) => {
  if (key === 'storageUsed') return a.storageUsed - b.storageUsed
  return String(a[key] ?? '').localeCompare(String(b[key] ?? ''))
}

const downloadTemplate = () => {
  const blob = new Blob([templateCsv()], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'users-template.csv'
  link.click()
  URL.revokeObjectURL(url)
}

const Tables = () => {
  usePageTitle('Users')
  const users = useUsers()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState({ key: 'name', direction: 'asc' })
  const [message, setMessage] = useState(null)
  const [confirmReset, setConfirmReset] = useState(false)

  const needle = query.trim().toLowerCase()
  const visible = users
    .filter((user) =>
      [user.name, user.email, user.team, user.role].some((text) =>
        text.toLowerCase().includes(needle),
      ),
    )
    .sort((a, b) => compare(a, b, sort.key) * (sort.direction === 'asc' ? 1 : -1))

  const changeSort = (key) =>
    setSort((current) =>
      current.key === key
        ? { key, direction: current.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' },
    )

  const handleFile = async (event) => {
    const input = event.target
    const file = input.files?.[0]
    input.value = ''
    if (!file) return

    if (file.size > MAX_FILE_BYTES) {
      setMessage({
        variant: 'danger',
        title: 'That file is too large',
        items: ['Use a file under 1 MB.'],
      })
      return
    }

    try {
      const result = importUsers(await file.text(), file.name, users)
      if (!result.ok) {
        logger.warn(`Import of ${file.name} was rejected`, result.errors[0])
        setMessage({
          variant: 'danger',
          title: `Nothing was imported from ${file.name}`,
          items: result.errors.slice(0, MAX_SHOWN_PROBLEMS),
          extra: result.errors.length - MAX_SHOWN_PROBLEMS,
        })
        return
      }
      if (result.users.length === 0) {
        setMessage({
          variant: 'info',
          title: `There is nothing new in ${file.name}`,
          items: [`All ${result.skipped} users in the file already exist.`],
        })
        return
      }
      addUsers(result.users)
      logger.info(`Imported ${result.users.length} users from ${file.name}`)
      setMessage({
        variant: 'success',
        title: `${result.users.length} ${result.users.length === 1 ? 'user' : 'users'} imported from ${file.name}`,
        items: result.skipped > 0 ? [`${result.skipped} already existed and were skipped.`] : [],
      })
    } catch (error) {
      logger.error('Import failed', error.message)
      setMessage({
        variant: 'danger',
        title: `${file.name} could not be read`,
        items: ['Try saving the file again, then choose it again.'],
      })
    }
  }

  const handleReset = () => {
    resetUsers()
    setConfirmReset(false)
    setMessage({
      variant: 'success',
      title: 'Sample data restored',
      items: ['Users you added or imported were removed.'],
    })
  }

  return (
    <>
      <PageHeader
        title="Users"
        description="Everyone who has access to this console. Add people one at a time, or import a file."
        actions={
          <Button to={PATHS.addUser} icon="user-plus">
            Add user
          </Button>
        }
      />

      <Card
        title="Import users"
        description="Upload a CSV or JSON file. The first row of a CSV must name the columns, and name and email are required. If any row has a problem, nothing is imported."
      >
        <Stack>
          <Input
            label="Choose a CSV or JSON file"
            hint="Maximum 1 MB. Emails that already exist are skipped."
            type="file"
            accept=".csv,.json"
            onChange={handleFile}
            fieldClassName="ds-field--narrow"
          />
          <FormActions>
            <Button variant="secondary" icon="download" onClick={downloadTemplate}>
              Download CSV template
            </Button>
            <Button variant="secondary" onClick={() => setConfirmReset(true)}>
              Reset to sample data
            </Button>
          </FormActions>
        </Stack>
      </Card>

      {message ? (
        <Alert variant={message.variant} title={message.title}>
          {message.items.length > 0 ? (
            <ul>
              {message.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {message.extra > 0 ? <p>…and {message.extra} more problems.</p> : null}
        </Alert>
      ) : null}

      <Card
        title="All users"
        description={
          <span aria-live="polite">
            Showing {visible.length} of {users.length} users
          </span>
        }
      >
        <Stack>
          <Input
            label="Search users"
            hint="Search by name, email, team or role."
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            fieldClassName="ds-field--narrow"
          />
          {visible.length > 0 ? (
            <DataTable
              caption="All users"
              columns={COLUMNS}
              rows={visible}
              getRowKey={(user) => user.id}
              sort={sort}
              onSortChange={changeSort}
            />
          ) : users.length === 0 ? (
            <EmptyState
              title="There are no users yet"
              action={<Button to={PATHS.addUser}>Add the first user</Button>}
            >
              Add a person, import a file, or restore the sample data.
            </EmptyState>
          ) : (
            <EmptyState
              title={`No users match “${query.trim()}”`}
              action={
                <Button variant="secondary" onClick={() => setQuery('')}>
                  Clear the search
                </Button>
              }
            >
              Check the spelling, or search for something else.
            </EmptyState>
          )}
        </Stack>
      </Card>

      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Reset to sample data?"
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleReset}>
              Reset users
            </Button>
          </>
        }
      >
        This removes every user you added or imported and brings back the original sample users. It
        cannot be undone.
      </Modal>
    </>
  )
}

export default Tables
