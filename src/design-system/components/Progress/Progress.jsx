import PropTypes from 'prop-types'
import { formatPercentValue } from '../../format.mjs'
import './Progress.scss'

/**
 * A bar showing a value from 0 to 100. The label is required because it is the
 * accessible name, and the value is always shown as text next to the bar.
 */
const Progress = ({ value, label }) => {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div className="ds-progress">
      <div
        className="ds-progress__track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        aria-valuetext={formatPercentValue(clamped)}
      >
        <div className="ds-progress__fill" style={{ width: `${clamped}%` }} />
      </div>
      <span className="ds-progress__value">{formatPercentValue(clamped)}</span>
    </div>
  )
}

Progress.propTypes = {
  value: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
}

export default Progress
