import classNames from 'classnames'
import PropTypes from 'prop-types'
import { createElement, useId } from 'react'
import './Card.scss'

/**
 * A titled surface that groups related content. The title is a real heading
 * (level 2 by default) and names the section for screen reader users.
 */
const Card = ({ title, description, actions, headingLevel = 2, narrow = false, children }) => {
  const headingId = useId()
  return (
    <section
      className={classNames('ds-card', narrow && 'ds-card--narrow')}
      aria-labelledby={title ? headingId : undefined}
    >
      {title ? (
        <header className="ds-card__header">
          <div>
            {createElement(
              `h${headingLevel}`,
              { id: headingId, className: 'ds-card__title' },
              title,
            )}
            {description ? <p className="ds-card__description">{description}</p> : null}
          </div>
          {actions ? <div className="ds-card__actions">{actions}</div> : null}
        </header>
      ) : null}
      <div className="ds-card__body">{children}</div>
    </section>
  )
}

Card.propTypes = {
  title: PropTypes.string,
  description: PropTypes.node,
  actions: PropTypes.node,
  headingLevel: PropTypes.oneOf([2, 3, 4]),
  narrow: PropTypes.bool,
  children: PropTypes.node,
}

export default Card
