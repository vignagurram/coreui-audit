import PropTypes from 'prop-types'
import './LoadingState.scss'

/** A spinner with text, announced to screen readers while a page or data loads. */
const LoadingState = ({ label = 'Loading' }) => (
  <div className="ds-loading" role="status">
    <span className="ds-loading__spinner" aria-hidden="true" />
    <span>{label}…</span>
  </div>
)

LoadingState.propTypes = {
  label: PropTypes.string,
}

export default LoadingState
