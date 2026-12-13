import PropTypes from 'prop-types'
import './Avatar.scss'

const initialsOf = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

/** Initials in a circle. Decorative: always show the person's name as text beside it. */
const Avatar = ({ name }) => (
  <span className="ds-avatar" aria-hidden="true">
    {initialsOf(name)}
  </span>
)

Avatar.propTypes = {
  name: PropTypes.string.isRequired,
}

export default Avatar
