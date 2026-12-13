import classNames from 'classnames'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import Icon, { ICON_NAMES } from '../Icon/Icon'
import './Button.scss'

export const BUTTON_VARIANTS = ['primary', 'secondary', 'danger', 'ghost']
export const BUTTON_SIZES = ['sm', 'md', 'lg']

/**
 * Text button. Renders a <button>, or a router link when `to` is given.
 * For a button that shows only an icon, use IconButton, which requires a label.
 */
const Button = ({
  variant = 'primary',
  size = 'md',
  block = false,
  loading = false,
  icon,
  to,
  className,
  children,
  disabled = false,
  type = 'button',
  ...rest
}) => {
  const classes = classNames(
    'ds-btn',
    `ds-btn--${variant}`,
    `ds-btn--${size}`,
    block && 'ds-btn--block',
    className,
  )
  const content = (
    <>
      {loading ? <span className="ds-btn__spinner" aria-hidden="true" /> : null}
      {!loading && icon ? <Icon name={icon} size={18} /> : null}
      <span>{children}</span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  )
}

Button.propTypes = {
  variant: PropTypes.oneOf(BUTTON_VARIANTS),
  size: PropTypes.oneOf(BUTTON_SIZES),
  block: PropTypes.bool,
  loading: PropTypes.bool,
  icon: PropTypes.oneOf(ICON_NAMES),
  to: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
  disabled: PropTypes.bool,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
}

export default Button
