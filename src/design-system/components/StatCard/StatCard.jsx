import PropTypes from 'prop-types'
import './StatCard.scss'

/** Wraps StatCards. A description list, so a screen reader hears each label with its value. */
export const StatGrid = ({ children }) => <dl className="ds-stat-grid">{children}</dl>

StatGrid.propTypes = {
  children: PropTypes.node.isRequired,
}

const TREND = {
  up: { symbol: '\u25B2', word: 'Up' },
  down: { symbol: '\u25BC', word: 'Down' },
}

/**
 * One key number. The label is always above the value, and a trend is always
 * written as words as well as a symbol, so it never depends on colour.
 */
const StatCard = ({ label, value, detail, trend }) => (
  <div className="ds-stat">
    <dt className="ds-stat__label">{label}</dt>
    <dd className="ds-stat__value">{value}</dd>
    {detail ? (
      <dd className="ds-stat__detail">
        {trend && TREND[trend] ? (
          <>
            <span aria-hidden="true">{TREND[trend].symbol} </span>
            <span className="ds-sr-only">{TREND[trend].word} </span>
          </>
        ) : null}
        {detail}
      </dd>
    ) : null}
  </div>
)

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  detail: PropTypes.string,
  trend: PropTypes.oneOf(['up', 'down']),
}

export default StatCard
