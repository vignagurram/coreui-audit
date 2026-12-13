import PropTypes from 'prop-types'
import { Badge, formatDate } from '../design-system'

const STATUS_VARIANT = { Active: 'primary', Invited: 'neutral', Suspended: 'danger' }

/** The status as a badge. The word is always shown, so colour is never the only signal. */
export const StatusBadge = ({ status }) => (
  <Badge variant={STATUS_VARIANT[status] ?? 'neutral'}>{status}</Badge>
)

StatusBadge.propTypes = {
  status: PropTypes.string.isRequired,
}

export const formatLastActive = (isoDate) => (isoDate ? formatDate(isoDate) : 'Not yet')
