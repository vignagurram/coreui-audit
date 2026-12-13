import PropTypes from 'prop-types'
import './PageHeader.scss'

/** The top of every screen: the one h1, a short description, and the main actions. */
const PageHeader = ({ title, description, actions }) => (
  <header className="ds-page-header">
    <div>
      <h1 className="ds-page-header__title">{title}</h1>
      {description ? <p className="ds-page-header__description">{description}</p> : null}
    </div>
    {actions ? <div className="ds-page-header__actions">{actions}</div> : null}
  </header>
)

PageHeader.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.node,
  actions: PropTypes.node,
}

export default PageHeader
