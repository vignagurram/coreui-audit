import PropTypes from 'prop-types'
import Avatar from '../Avatar/Avatar'
import './DataTable.scss'

/** A name with a second line of detail (for example an email address) and an avatar. */
const IdentityCell = ({ name, detail }) => (
  <div className="ds-identity">
    <Avatar name={name} />
    <div>
      <div className="ds-identity__name">{name}</div>
      {detail ? <div className="ds-identity__detail">{detail}</div> : null}
    </div>
  </div>
)

IdentityCell.propTypes = {
  name: PropTypes.string.isRequired,
  detail: PropTypes.string,
}

export default IdentityCell
