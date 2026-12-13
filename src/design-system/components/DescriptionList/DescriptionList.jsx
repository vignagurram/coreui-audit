import PropTypes from 'prop-types'
import './DescriptionList.scss'

/** Labels and values in pairs, for example a settings or status summary. */
const DescriptionList = ({ items }) => (
  <dl className="ds-dl">
    {items.map((item) => (
      <div key={item.label} className="ds-dl__row">
        <dt className="ds-dl__label">{item.label}</dt>
        <dd className="ds-dl__value">{item.value}</dd>
      </div>
    ))}
  </dl>
)

DescriptionList.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.node.isRequired,
    }),
  ).isRequired,
}

export default DescriptionList
