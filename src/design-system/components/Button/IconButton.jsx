import classNames from 'classnames'
import PropTypes from 'prop-types'
import Icon, { ICON_NAMES } from '../Icon/Icon'
import { BUTTON_SIZES, BUTTON_VARIANTS } from './Button'
import './Button.scss'

/** A button that shows only an icon. The label is required: it is the accessible name. */
const IconButton = ({
  label,
  icon,
  variant = 'secondary',
  size = 'md',
  className,
  type = 'button',
  ...rest
}) => (
  <button
    type={type}
    className={classNames(
      'ds-btn',
      `ds-btn--${variant}`,
      `ds-btn--${size}`,
      'ds-btn--icon',
      className,
    )}
    aria-label={label}
    title={label}
    {...rest}
  >
    <Icon name={icon} size={20} />
  </button>
)

IconButton.propTypes = {
  label: PropTypes.string.isRequired,
  icon: PropTypes.oneOf(ICON_NAMES).isRequired,
  variant: PropTypes.oneOf(BUTTON_VARIANTS),
  size: PropTypes.oneOf(BUTTON_SIZES),
  className: PropTypes.string,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
}

export default IconButton
