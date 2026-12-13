import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import './TextLink.scss'

/** An inline link. Always underlined, with text that says where it goes. */
const TextLink = ({ to, href, children, ...rest }) =>
  to ? (
    <Link to={to} className="ds-link" {...rest}>
      {children}
    </Link>
  ) : (
    <a href={href} className="ds-link" {...rest}>
      {children}
    </a>
  )

TextLink.propTypes = {
  to: PropTypes.string,
  href: PropTypes.string,
  children: PropTypes.node.isRequired,
}

export default TextLink
