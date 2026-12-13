import PropTypes from 'prop-types'
import './Field.scss'

/** A form with consistent spacing between fields. Validation is done in code, so the browser's own pop-ups are off. */
export const Form = ({ children, ...rest }) => (
  <form className="ds-form" noValidate {...rest}>
    {children}
  </form>
)

Form.propTypes = {
  children: PropTypes.node.isRequired,
}

/** The row of buttons at the bottom of a form. The main action comes first. */
export const FormActions = ({ children }) => <div className="ds-form__actions">{children}</div>

FormActions.propTypes = {
  children: PropTypes.node.isRequired,
}
