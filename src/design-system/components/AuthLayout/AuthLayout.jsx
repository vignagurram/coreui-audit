import PropTypes from 'prop-types'
import './AuthLayout.scss'

/** A centred card for sign-in style pages that have no side navigation. */
const AuthLayout = ({ appName, title, description, footer, children }) => (
  <div className="ds-root ds-auth">
    <main id="main-content" className="ds-auth__main">
      <p className="ds-auth__brand">{appName}</p>
      <div className="ds-auth__card">
        <div>
          <h1 className="ds-auth__title">{title}</h1>
          {description ? <p className="ds-auth__description">{description}</p> : null}
        </div>
        {children}
        {footer ? <p className="ds-auth__footer">{footer}</p> : null}
      </div>
    </main>
  </div>
)

AuthLayout.propTypes = {
  appName: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.node,
  footer: PropTypes.node,
  children: PropTypes.node,
}

export default AuthLayout
