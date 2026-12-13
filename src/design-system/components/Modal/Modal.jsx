import PropTypes from 'prop-types'
import { useEffect, useId, useRef } from 'react'
import IconButton from '../Button/IconButton'
import './Modal.scss'

/**
 * A dialog built on the native <dialog> element. The browser traps focus inside it,
 * closes it with the Escape key, and returns focus to the button that opened it.
 */
const Modal = ({ open, onClose, title, children, actions }) => {
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const handleClick = (event) => {
    // A click on the dark backdrop lands on the dialog element itself.
    if (event.target === dialogRef.current) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="ds-modal"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={handleClick}
    >
      <div className="ds-modal__panel">
        <div className="ds-modal__header">
          <h2 id={titleId} className="ds-modal__title">
            {title}
          </h2>
          <IconButton
            label="Close dialog"
            icon="close"
            variant="ghost"
            size="sm"
            onClick={onClose}
          />
        </div>
        <div className="ds-modal__body">{children}</div>
        {actions ? <div className="ds-modal__actions">{actions}</div> : null}
      </div>
    </dialog>
  )
}

Modal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
  actions: PropTypes.node,
}

export default Modal
