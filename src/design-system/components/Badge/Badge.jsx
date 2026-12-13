import classNames from 'classnames'
import PropTypes from 'prop-types'
import './Badge.scss'

export const BADGE_VARIANTS = ['neutral', 'primary', 'danger']

/** A short status label. The meaning is always in the text, never in the colour alone. */
const Badge = ({ variant = 'neutral', children }) => (
  <span className={classNames('ds-badge', `ds-badge--${variant}`)}>{children}</span>
)

Badge.propTypes = {
  variant: PropTypes.oneOf(BADGE_VARIANTS),
  children: PropTypes.node.isRequired,
}

export default Badge
