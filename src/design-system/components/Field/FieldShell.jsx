import classNames from 'classnames'
import PropTypes from 'prop-types'
import Icon from '../Icon/Icon'
import './Field.scss'

/** Builds the aria-describedby value for a control from its hint and error ids. */
export const describedBy = (id, hint, error) => {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean)
  return ids.length > 0 ? ids.join(' ') : undefined
}

/**
 * The label, hint and error text shared by Input, Select and Textarea.
 * The control itself is passed as children.
 */
const FieldShell = ({ id, label, hint, error, required = false, className, children }) => (
  <div className={classNames('ds-field', className)}>
    <label className="ds-field__label" htmlFor={id}>
      {label}
      {required ? <span className="ds-field__required"> (required)</span> : null}
    </label>
    {hint ? (
      <p className="ds-field__hint" id={`${id}-hint`}>
        {hint}
      </p>
    ) : null}
    {children}
    {error ? (
      <p className="ds-field__error" id={`${id}-error`}>
        <Icon name="alert" size={18} />
        <span>{error}</span>
      </p>
    ) : null}
  </div>
)

FieldShell.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  hint: PropTypes.node,
  error: PropTypes.string,
  required: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
}

export default FieldShell
