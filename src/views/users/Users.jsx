import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, DataTable, Input, PageHeader } from '../../design-system'
import { useUsers } from '../../app/usersStore'
import { StatusBadge, formatLastActive } from '../../app/userUi'
import { PATHS } from '../../app/navigation'
import { usePageTitle } from '../../app/usePageTitle'

const Users = () => {
  usePageTitle('Users')

  const users = useUsers()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return users

    return users.filter((user) =>
      [user.name, user.email, user.role, user.team, user.status]
        .join(' ')
        .toLowerCase()
        .includes(query),
    )
  }, [users, search])

  const columns = [
    {
      key: 'name',
      header: 'Name',
      sortable: true,
      rowHeader: true,
    },
    { key: 'email', header: 'Email', sortable: true },
    { key: 'role', header: 'Role', sortable: true },
    { key: 'team', header: 'Team', sortable: true },
    {
      key: 'status',
      header: 'Status',
      render: (user) => <StatusBadge status={user.status} />,
    },
    {
      key: 'lastActive',
      header: 'Last active',
      render: (user) => formatLastActive(user.lastActive),
    },
  ]

  return (
    <main>
      <PageHeader
        title="Users"
        description="Manage your team members, roles and account access."
        actions={
          <Button to={PATHS.addUser} icon="user-plus">
            Add user
          </Button>
        }
      />

      <section className="ds-section" aria-label="User management">
        <div className="ds-toolbar">
          <Input
            label="Search users"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            hint="Search by name, email, role, team or status."
          />
          <p aria-live="polite">
            {filteredUsers.length} {filteredUsers.length === 1 ? 'user' : 'users'}
          </p>
        </div>

        {filteredUsers.length > 0 ? (
          <DataTable
            caption="Team members"
            columns={columns}
            rows={filteredUsers}
            getRowKey={(user) => user.id}
          />
        ) : (
          <p role="status">No users found. Try a different search.</p>
        )}
      </section>
    </main>
  )
}

export default Users
