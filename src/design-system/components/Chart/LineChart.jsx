import {
  CategoryScale,
  Chart,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js'
import PropTypes from 'prop-types'
import { useEffect, useRef } from 'react'
import DataTable from '../Table/DataTable'
import './LineChart.scss'

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip)

// Series are told apart by line style and marker shape as well as colour.
const TONES = {
  accent: '--ds-color-accent',
  text: '--ds-color-text-primary',
  danger: '--ds-color-danger-text',
}

const readToken = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

const withAlpha = (hex, alpha) => {
  const value = hex.replace('#', '')
  const r = parseInt(value.slice(0, 2), 16)
  const g = parseInt(value.slice(2, 4), 16)
  const b = parseInt(value.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

const Marker = ({ shape }) => {
  if (shape === 'circle') return <circle cx="18" cy="6" r="4" />
  if (shape === 'rectRot')
    return <rect x="14" y="2" width="8" height="8" transform="rotate(45 18 6)" />
  return null
}

Marker.propTypes = { shape: PropTypes.string }

const SERIES_SHAPE = PropTypes.shape({
  label: PropTypes.string.isRequired,
  data: PropTypes.arrayOf(PropTypes.number).isRequired,
  tone: PropTypes.oneOf(Object.keys(TONES)),
  dash: PropTypes.arrayOf(PropTypes.number),
  marker: PropTypes.oneOf(['circle', 'rectRot', 'none']),
})

/**
 * A line chart with a written legend, a text summary for screen readers, and the
 * same numbers available as a table. Pass `series` and `labels` as stable values
 * (defined outside the component, or memoised) so the chart is not redrawn needlessly.
 */
const LineChart = ({
  labels,
  series,
  yMax,
  yStep,
  valueFormatter,
  summary,
  tableCaption,
  categoryHeader,
}) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const fontFamily = readToken('--ds-font-family')
    const fontSize = Number.parseInt(readToken('--ds-font-size-xs'), 10)
    const tickColor = readToken('--ds-color-text-secondary')
    const gridColor = withAlpha(readToken('--ds-color-border'), 0.3)
    const tick = { color: tickColor, font: { family: fontFamily, size: fontSize } }

    const chart = new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: series.map((item) => {
          const color = readToken(TONES[item.tone ?? 'accent'])
          return {
            label: item.label,
            data: item.data,
            borderColor: color,
            backgroundColor: color,
            borderWidth: 2,
            borderDash: item.dash ?? [],
            pointStyle: item.marker === 'rectRot' ? 'rectRot' : 'circle',
            pointRadius: item.marker === 'none' ? 0 : 5,
            pointHoverRadius: 7,
            tension: 0,
          }
        }),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: readToken('--ds-color-page-bg'),
            borderColor: readToken('--ds-color-border'),
            borderWidth: 1,
            titleColor: readToken('--ds-color-text-primary'),
            bodyColor: readToken('--ds-color-text-primary'),
            callbacks: {
              label: (context) => `${context.dataset.label}: ${valueFormatter(context.parsed.y)}`,
            },
          },
        },
        scales: {
          x: { grid: { color: gridColor }, ticks: tick },
          y: {
            min: 0,
            max: yMax,
            grid: { color: gridColor },
            ticks: { ...tick, stepSize: yStep, callback: (value) => valueFormatter(value) },
          },
        },
      },
    })
    return () => chart.destroy()
  }, [labels, series, yMax, yStep, valueFormatter])

  const columns = [
    { key: 'label', header: categoryHeader, rowHeader: true },
    ...series.map((item, index) => ({
      key: `series-${index}`,
      header: item.label,
      align: 'right',
    })),
  ]
  const rows = labels.map((label, index) => {
    const row = { label }
    series.forEach((item, seriesIndex) => {
      row[`series-${seriesIndex}`] = valueFormatter(item.data[index])
    })
    return row
  })

  return (
    <figure className="ds-chart">
      <ul className="ds-chart__legend" aria-label="Chart legend">
        {series.map((item) => (
          <li key={item.label} className="ds-chart__legend-item">
            <svg width="36" height="12" viewBox="0 0 36 12" aria-hidden="true" focusable="false">
              <g className={`ds-chart__swatch ds-chart__swatch--${item.tone ?? 'accent'}`}>
                <line
                  x1="0"
                  y1="6"
                  x2="36"
                  y2="6"
                  strokeWidth="2"
                  strokeDasharray={item.dash?.join(' ')}
                />
                <Marker shape={item.marker ?? 'circle'} />
              </g>
            </svg>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
      <div className="ds-chart__canvas" role="img" aria-label={summary}>
        <canvas ref={canvasRef} />
      </div>
      <details className="ds-chart__details">
        <summary>View the chart data as a table</summary>
        <DataTable
          caption={tableCaption}
          captionVisible
          columns={columns}
          rows={rows}
          getRowKey={(row) => row.label}
        />
      </details>
    </figure>
  )
}

LineChart.propTypes = {
  labels: PropTypes.arrayOf(PropTypes.string).isRequired,
  series: PropTypes.arrayOf(SERIES_SHAPE).isRequired,
  yMax: PropTypes.number.isRequired,
  yStep: PropTypes.number.isRequired,
  valueFormatter: PropTypes.func.isRequired,
  summary: PropTypes.string.isRequired,
  tableCaption: PropTypes.string.isRequired,
  categoryHeader: PropTypes.string.isRequired,
}

export default LineChart
