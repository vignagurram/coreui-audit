import { useState } from 'react'
import DoDont from '../../docs/DoDont'
import DataTable from './DataTable'
import IdentityCell from './IdentityCell'

const ROWS = [
  { id: 1, name: 'Amelia Brooks', email: 'amelia.brooks@example.com', team: 'Engineering' },
  { id: 2, name: 'Rafael Costa', email: 'rafael.costa@example.com', team: 'Design' },
  { id: 3, name: 'Hana Mori', email: 'hana.mori@example.com', team: 'Finance' },
]

const COLUMNS = [
  {
    key: 'name',
    header: 'User',
    rowHeader: true,
    render: (row) => <IdentityCell name={row.name} detail={row.email} />,
  },
  { key: 'team', header: 'Team' },
]

export default {
  title: 'Components/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  args: {
    caption: 'Team members',
    columns: COLUMNS,
    rows: ROWS,
    getRowKey: (row) => row.id,
  },
  parameters: {
    docs: {
      description: {
        component:
          'A table for comparing records across the same columns. Each column has a header cell, the first column is a row header, and every table has a caption.\n\n**When to use:** many records with the same fields. For a single record use a description list.\n\n**Accessibility:** sortable columns are real buttons and set `aria-sort`. On narrow screens the table scrolls inside a region that can be reached with the keyboard.',
      },
    },
  },
}

const SortableDemo = () => {
  const [sort, setSort] = useState({ key: 'team', direction: 'asc' })
  const rows = [...ROWS].sort(
    (a, b) => a.team.localeCompare(b.team) * (sort.direction === 'asc' ? 1 : -1),
  )
  const columns = COLUMNS.map((column) => ({ ...column, sortable: column.key === 'team' }))
  return (
    <DataTable
      caption="Team members, sortable by team"
      columns={columns}
      rows={rows}
      getRowKey={(row) => row.id}
      sort={sort}
      onSortChange={() =>
        setSort((c) => ({ ...c, direction: c.direction === 'asc' ? 'desc' : 'asc' }))
      }
    />
  )
}

export const Default = {}

export const Sortable = { render: () => <SortableDemo /> }

export const Usage = {
  render: () => (
    <DoDont
      doText="Align text to the left and numbers to the right, and keep each column consistent."
      doExample={
        <DataTable
          caption="Example"
          columns={COLUMNS}
          rows={ROWS.slice(0, 2)}
          getRowKey={(r) => r.id}
        />
      }
      dontText="Do not use a table to lay out a page. Use a table only for data."
      dontExample={
        <p>A layout table has no header cells, so screen readers announce it as data.</p>
      }
    />
  ),
}
