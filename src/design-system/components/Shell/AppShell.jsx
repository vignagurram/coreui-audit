import classNames from 'classnames'
import PropTypes from 'prop-types'
import { useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Avatar from '../Avatar/Avatar'
import Button from '../Button/Button'
import IconButton from '../Button/IconButton'
import Icon, { ICON_NAMES } from '../Icon/Icon'
import './Shell.scss'

/**
 * The frame around every signed-in screen: skip link, top bar, side navigation,
 * the one <main> landmark and a footer.
 *
 * nav: [{ to, label, icon, end? }]
 * On narrow screens the navigation opens from the menu button and closes when the
 * route changes, when Escape is pressed, or when the dark area is clicked.
 */
const AppShell = ({ appName, nav, userLabel, onSignOut, footer, children }) => {
  const location = useLocation()
  // Remember the path the menu was opened on, so changing page closes it without an effect.
  const [openPath, setOpenPath] = useState(null)
  const navOpen = openPath === location.pathname
  const mainRef = useRef(null)

  const toggleNav = () => setOpenPath(navOpen ? null : location.pathname)

  const skipToMain = (event) => {
    // A normal #main-content link would change the hash route, so move focus by hand.
    event.preventDefault()
    if (mainRef.current) mainRef.current.focus()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && navOpen) setOpenPath(null)
  }

  return (
    <div className="ds-root ds-shell" onKeyDown={handleKeyDown}>
      <a className="ds-skip-link" href="#main-content" onClick={skipToMain}>
        Skip to main content
      </a>
      <header className="ds-topbar">
        <IconButton
          label={navOpen ? 'Close navigation menu' : 'Open navigation menu'}
          icon="menu"
          variant="ghost"
          className="ds-topbar__menu"
          aria-expanded={navOpen}
          aria-controls="app-nav"
          onClick={toggleNav}
        />
        <span className="ds-topbar__brand">{appName}</span>
        <div className="ds-topbar__user">
          <Avatar name={userLabel} />
          <span className="ds-topbar__email">{userLabel}</span>
          <Button variant="secondary" size="sm" icon="sign-out" onClick={onSignOut}>
            Sign out
          </Button>
        </div>
      </header>
      <div className="ds-shell__body">
        <nav
          id="app-nav"
          className={classNames('ds-sidebar', navOpen && 'is-open')}
          aria-label="Main"
        >
          <ul className="ds-nav">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => classNames('ds-nav__link', isActive && 'is-active')}
                >
                  <Icon name={item.icon} size={20} />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        {navOpen ? (
          <div className="ds-shell__scrim" aria-hidden="true" onClick={toggleNav} />
        ) : null}
        <div className="ds-shell__content">
          <main id="main-content" ref={mainRef} tabIndex={-1} className="ds-main">
            {children}
          </main>
          <footer className="ds-footer">{footer}</footer>
        </div>
      </div>
    </div>
  )
}

AppShell.propTypes = {
  appName: PropTypes.string.isRequired,
  nav: PropTypes.arrayOf(
    PropTypes.shape({
      to: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      icon: PropTypes.oneOf(ICON_NAMES).isRequired,
      end: PropTypes.bool,
    }),
  ).isRequired,
  userLabel: PropTypes.string.isRequired,
  onSignOut: PropTypes.func.isRequired,
  footer: PropTypes.node,
  children: PropTypes.node,
}

export default AppShell
