import classNames from 'classnames'
import PropTypes from 'prop-types'
import Icon from '../Icon/Icon'
import './Alert.scss'

export const ALERT_VARIANTS = ['info', 'success', 'danger']

const ICONS = { info: 'info', success: 'check-circle', danger: 'alert' }

/**
 * A message about the result of an action. Danger alerts are announced at once
 * (role="alert"); info and success alerts are announced politely (role="status").
 */
const Alert = ({ variant = 'info', title, children }) => (
  <div
    className={classNames('ds-alert', `ds-alert--${variant}`)}
    role={variant === 'danger' ? 'alert' : 'status'}
  >
    <Icon name={ICONS[variant]} size={22} />
    <div className="ds-alert__content">
      <p className="ds-alert__title">{title}</p>
      {children ? <div className="ds-alert__body">{children}</div> : null}
    </div>
  </div>
)

Alert.propTypes = {
  variant: PropTypes.oneOf(ALERT_VARIANTS),
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
}

export default Alert
