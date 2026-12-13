import DoDont from '../../docs/DoDont'
import StatCard, { StatGrid } from './StatCard'

export default {
  title: 'Components/StatCard',
  component: StatCard,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <StatGrid>
        <Story />
      </StatGrid>
    ),
  ],
  args: { label: 'Visits in Dec', value: '211.4K', detail: '8.6% vs Nov', trend: 'up' },
  parameters: {
    docs: {
      description: {
        component:
          'One key number with its label above it and an optional detail line below. Wrap several in a `StatGrid`.\n\n**Accessibility:** the group is a description list, so a screen reader reads each label with its value. A trend is written as words (“Up”, “Down”) as well as a symbol.',
      },
    },
  },
}

export const Default = {}

export const Variants = {
  render: () => (
    <StatGrid>
      <StatCard label="Total users" value="12" detail="2 invited, 1 suspended" />
      <StatCard label="Visits in Dec" value="211.4K" detail="8.6% vs Nov" trend="up" />
      <StatCard label="Bounce rate" value="40.2%" detail="1.1% vs Nov" trend="down" />
      <StatCard label="No detail" value="5" />
    </StatGrid>
  ),
}

export const Usage = {
  render: () => (
    <DoDont
      doText="Put the label above the value, and format numbers the same way everywhere (26K, 1,792, 40.2%)."
      doExample={<StatCard label="Total users" value="26K" />}
      dontText="Do not colour a card to mean something. A red card for a neutral number reads as an error."
      dontExample={<p>Use the same card for every metric.</p>}
    />
  ),
}
