import classNames from 'classnames'
import PropTypes from 'prop-types'
import { useId } from 'react'
import FieldShell, { describedBy } from './FieldShell'

/** Native select with a visible label. `options` is a list of strings or { value, label }. */
const Select = ({
  label,
  hint,
  error,
  required = false,
  id,
  fieldClassName,
  className,
  options,
  placeholder,
  ...rest
}) => {
  const autoId = useId()
  const selectId = id ?? autoId
  return (
    <FieldShell
      id={selectId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={fieldClassName}
    >
      <div className="ds-select-wrap">
        <select
          id={selectId}
          className={classNames('ds-select', className)}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy(selectId, hint, error)}
          required={required}
          {...rest}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((option) => {
            const { value, text } =
              typeof option === 'string'
                ? { value: option, text: option }
                : { value: option.value, text: option.label }
            return (
              <option key={value} value={value}>
                {text}
              </option>
            )
          })}
        </select>
      </div>
    </FieldShell>
  )
}

Select.propTypes = {
  label: PropTypes.string.isRequired,
  hint: PropTypes.node,
  error: PropTypes.string,
  required: PropTypes.bool,
  id: PropTypes.string,
  fieldClassName: PropTypes.string,
  className: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({ value: PropTypes.string.isRequired, label: PropTypes.string.isRequired }),
    ]),
  ).isRequired,
  placeholder: PropTypes.string,
}

export default Select
