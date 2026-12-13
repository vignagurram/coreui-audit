import classNames from 'classnames'
import PropTypes from 'prop-types'
import { useId } from 'react'
import FieldShell, { describedBy } from './FieldShell'

/** Multi-line text field. Pass `maxLength` and `value` to show a character counter. */
const Textarea = ({
  label,
  hint,
  error,
  required = false,
  id,
  fieldClassName,
  className,
  maxLength,
  value,
  rows = 4,
  ...rest
}) => {
  const autoId = useId()
  const textareaId = id ?? autoId
  const showCounter = typeof maxLength === 'number' && typeof value === 'string'
  return (
    <FieldShell
      id={textareaId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={fieldClassName}
    >
      <textarea
        id={textareaId}
        className={classNames('ds-textarea', className)}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(textareaId, hint, error)}
        required={required}
        maxLength={maxLength}
        value={value}
        rows={rows}
        {...rest}
      />
      {showCounter ? (
        <p className="ds-field__counter">
          {value.length} of {maxLength} characters
        </p>
      ) : null}
    </FieldShell>
  )
}

Textarea.propTypes = {
  label: PropTypes.string.isRequired,
  hint: PropTypes.node,
  error: PropTypes.string,
  required: PropTypes.bool,
  id: PropTypes.string,
  fieldClassName: PropTypes.string,
  className: PropTypes.string,
  maxLength: PropTypes.number,
  value: PropTypes.string,
  rows: PropTypes.number,
}

export default Textarea
