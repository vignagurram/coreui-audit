import {
  Card,
  DataTable,
  IdentityCell,
  LineChart,
  PageHeader,
  Progress,
  StatCard,
  StatGrid,
  TextLink,
  changeBetween,
  formatCompact,
  formatDateRange,
  formatNumber,
  formatPercent,
} from '../../design-system'
import traffic from '../../app/data/traffic.json'
import { PATHS } from '../../app/navigation.mjs'
import { usePageTitle } from '../../app/usePageTitle'
import { StatusBadge, formatLastActive } from '../../app/userUi'
import { useUsers } from '../../app/usersStore'

// The chart inputs are defined once, outside the component, so the chart is only drawn once.
const LABELS = traffic.months
const SERIES = [
  { label: 'Visits', data: traffic.visits, tone: 'text', marker: 'circle' },
  {
    label: 'Unique visitors',
    data: traffic.uniqueVisitors,
    tone: 'accent',
    dash: [8, 6],
    marker: 'rectRot',
  },
  {
    label: 'Monthly target',
    data: LABELS.map(() => traffic.target),
    tone: 'danger',
    dash: [2, 6],
    marker: 'none',
  },
]

const RECENT_COLUMNS = [
  {
    key: 'name',
    header: 'User',
    rowHeader: true,
    render: (user) => <IdentityCell name={user.name} detail={user.email} />,
  },
  { key: 'team', header: 'Team' },
  { key: 'status', header: 'Status', render: (user) => <StatusBadge status={user.status} /> },
  {
    key: 'storageUsed',
    header: 'Storage used',
    render: (user) => <Progress value={user.storageUsed} label={`Storage used by ${user.name}`} />,
  },
  { key: 'lastActive', header: 'Last active', render: (user) => formatLastActive(user.lastActive) },
]

const last = (list) => list[list.length - 1]
const previous = (list) => list[list.length - 2]

const trafficStat = (label, values) => {
  const change = changeBetween(last(values), previous(values))
  return {
    label: `${label} in ${last(LABELS)}`,
    value: formatCompact(last(values)),
    detail: `${formatPercent(Math.abs(change))} vs ${previous(LABELS)}`,
    trend: change >= 0 ? 'up' : 'down',
  }
}

const chartSummary = () => {
  const visits = traffic.visits
  const direction = last(visits) >= visits[0] ? 'rose' : 'fell'
  const monthsAtTarget = visits.filter((value) => value >= traffic.target).length
  return (
    `Line chart of monthly visits, unique visitors and a target of ${formatNumber(traffic.target)} visits. ` +
    `Visits ${direction} from ${formatNumber(visits[0])} in ${LABELS[0]} to ${formatNumber(last(visits))} in ${last(LABELS)}, ` +
    `and met the target in ${monthsAtTarget} of ${LABELS.length} months.`
  )
}

const Dashboard = () => {
  usePageTitle('Dashboard')
  const users = useUsers()

  const total = users.length
  const active = users.filter((user) => user.status === 'Active').length
  const invited = users.filter((user) => user.status === 'Invited').length
  const suspended = users.filter((user) => user.status === 'Suspended').length

  const recent = users
    .filter((user) => user.lastActive)
    .sort((a, b) => b.lastActive.localeCompare(a.lastActive))
    .slice(0, 5)

  const visitsStat = trafficStat('Visits', traffic.visits)
  const uniqueStat = trafficStat('Unique visitors', traffic.uniqueVisitors)

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="A summary of who has access and how much traffic the product is getting."
      />

      <StatGrid>
        <StatCard
          label="Total users"
          value={formatNumber(total)}
          detail={`${formatNumber(invited)} invited, ${formatNumber(suspended)} suspended`}
        />
        <StatCard
          label="Active users"
          value={formatNumber(active)}
          detail={`${formatPercent(total === 0 ? 0 : active / total)} of all users`}
        />
        <StatCard {...visitsStat} />
        <StatCard {...uniqueStat} />
      </StatGrid>

      <Card title="Traffic" description={formatDateRange(traffic.period.start, traffic.period.end)}>
        <LineChart
          labels={LABELS}
          series={SERIES}
          yMax={250000}
          yStep={50000}
          valueFormatter={formatCompact}
          summary={chartSummary()}
          tableCaption="Monthly visits, unique visitors and target"
          categoryHeader="Month"
        />
      </Card>

      <Card
        title="Recently active users"
        description="The five people who were active most recently."
        actions={<TextLink to={PATHS.users}>View all users</TextLink>}
      >
        <DataTable
          caption="Recently active users"
          columns={RECENT_COLUMNS}
          rows={recent}
          getRowKey={(user) => user.id}
        />
      </Card>
    </>
  )
}

export default Dashboard
