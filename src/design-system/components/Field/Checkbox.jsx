import classNames from 'classnames'
import PropTypes from 'prop-types'
import { useId } from 'react'
import './Field.scss'

/** Checkbox with a clickable label and an optional hint underneath. */
const Checkbox = ({ label, hint, id, className, ...rest }) => {
  const autoId = useId()
  const checkId = id ?? autoId
  return (
    <div className="ds-check">
      <input
        id={checkId}
        type="checkbox"
        className={classNames('ds-check__input', className)}
        aria-describedby={hint ? `${checkId}-hint` : undefined}
        {...rest}
      />
      <label className="ds-check__label" htmlFor={checkId}>
        {label}
      </label>
      {hint ? (
        <p className="ds-field__hint ds-check__hint" id={`${checkId}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  )
}

Checkbox.propTypes = {
  label: PropTypes.string.isRequired,
  hint: PropTypes.node,
  id: PropTypes.string,
  className: PropTypes.string,
}

export default Checkbox
