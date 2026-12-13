import PropTypes from 'prop-types'
import './Stack.scss'

/** Stacks its children vertically with consistent spacing. */
const Stack = ({ children }) => <div className="ds-stack">{children}</div>

Stack.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Stack
