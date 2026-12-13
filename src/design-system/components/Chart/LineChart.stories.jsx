import DoDont from '../../docs/DoDont'
import { formatCompact } from '../../format.mjs'
import LineChart from './LineChart'

const LABELS = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const SERIES = [
  {
    label: 'Visits',
    data: [128400, 141200, 133900, 162700, 178300, 194600, 211400],
    tone: 'text',
    marker: 'circle',
  },
  {
    label: 'Unique visitors',
    data: [74200, 80100, 77500, 93800, 101600, 112900, 121300],
    tone: 'accent',
    dash: [8, 6],
    marker: 'rectRot',
  },
  {
    label: 'Monthly target',
    data: LABELS.map(() => 180000),
    tone: 'danger',
    dash: [2, 6],
    marker: 'none',
  },
]

export default {
  title: 'Components/LineChart',
  component: LineChart,
  tags: ['autodocs'],
  args: {
    labels: LABELS,
    series: SERIES,
    yMax: 250000,
    yStep: 50000,
    valueFormatter: formatCompact,
    summary: 'Line chart of monthly visits, unique visitors and a target of 180,000 visits.',
    tableCaption: 'Monthly visits, unique visitors and target',
    categoryHeader: 'Month',
  },
  parameters: {
    docs: {
      description: {
        component:
          'A line chart for a trend over time. Lines differ by style and marker as well as colour, the legend is written out, and the same numbers are available as a table.\n\n**Accessibility:** `summary` is read by screen readers in place of the picture, so state the main finding in it. Pass `series` and `labels` as stable values so the chart is not redrawn on every render.',
      },
    },
  },
}

export const Default = {}

export const Usage = {
  render: () => (
    <DoDont
      doText="Start the axis at zero, use even steps, and make the title match the dates shown."
      doExample={<p>Axis 0 to 250K in steps of 50K, labelled Jun to Dec.</p>}
      dontText="Do not use uneven axis steps or a date range that disagrees with the labels."
      dontExample={<p>Ticks at 0, 100, 200 and 250, with a title that says October to April.</p>}
    />
  ),
}
