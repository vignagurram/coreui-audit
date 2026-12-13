import PropTypes from 'prop-types'
import './EmptyState.scss'

/** Shown when there is nothing to display. Say what is missing and what to do next. */
const EmptyState = ({ title, children, action }) => (
  <div className="ds-empty">
    <p className="ds-empty__title">{title}</p>
    {children ? <p className="ds-empty__body">{children}</p> : null}
    {action ? <div className="ds-empty__action">{action}</div> : null}
  </div>
)

EmptyState.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
  action: PropTypes.node,
}

export default EmptyState
