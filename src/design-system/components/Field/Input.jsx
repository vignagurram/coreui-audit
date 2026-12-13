import classNames from 'classnames'
import PropTypes from 'prop-types'
import { useId } from 'react'
import FieldShell, { describedBy } from './FieldShell'

/**
 * Single-line text field with a visible label. Avoid placeholders: put the
 * format in `hint` instead, so the text stays visible once the field is filled.
 */
const Input = ({
  label,
  hint,
  error,
  required = false,
  id,
  fieldClassName,
  suffix,
  className,
  type = 'text',
  ...rest
}) => {
  const autoId = useId()
  const inputId = id ?? autoId
  return (
    <FieldShell
      id={inputId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={fieldClassName}
    >
      <div className="ds-input-group">
        <input
          id={inputId}
          type={type}
          className={classNames('ds-input', className)}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy(inputId, hint, error)}
          required={required}
          {...rest}
        />
        {suffix}
      </div>
    </FieldShell>
  )
}

Input.propTypes = {
  label: PropTypes.string.isRequired,
  hint: PropTypes.node,
  error: PropTypes.string,
  required: PropTypes.bool,
  id: PropTypes.string,
  fieldClassName: PropTypes.string,
  suffix: PropTypes.node,
  className: PropTypes.string,
  type: PropTypes.string,
}

export default Input
