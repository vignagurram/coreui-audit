import PropTypes from 'prop-types'
import './docs.scss'

/** A pair of examples for a usage rule. Both are labelled in words, so colour is never the only cue. */
const DoDont = ({ doText, doExample, dontText, dontExample }) => (
  <div className="ds-docs-dodont">
    <section className="ds-docs-dodont__item" aria-label="Do">
      <span className="ds-docs-dodont__label">✓ Do</span>
      <div className="ds-docs-dodont__example">{doExample}</div>
      <p>{doText}</p>
    </section>
    <section className="ds-docs-dodont__item ds-docs-dodont__item--dont" aria-label="Don’t">
      <span className="ds-docs-dodont__label">✕ Don’t</span>
      <div className="ds-docs-dodont__example">{dontExample}</div>
      <p>{dontText}</p>
    </section>
  </div>
)

DoDont.propTypes = {
  doText: PropTypes.string.isRequired,
  doExample: PropTypes.node.isRequired,
  dontText: PropTypes.string.isRequired,
  dontExample: PropTypes.node.isRequired,
}

export default DoDont
