import PropTypes from 'prop-types'
import { Component } from 'react'
import Alert from '../Alert/Alert'
import Button from '../Button/Button'

/**
 * Catches a crash in the part of the page below it and shows a visible message
 * with a way to recover, instead of a blank screen.
 */
class ErrorBoundary extends Component {
  static propTypes = {
    children: PropTypes.node,
    onError: PropTypes.func,
  }

  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    if (this.props.onError) this.props.onError(error, info)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <Alert variant="danger" title="This page could not be shown">
        <p>Something went wrong while drawing this page. Your data has not been changed.</p>
        <p>{this.state.error.message}</p>
        <p>
          <Button variant="secondary" size="sm" onClick={() => window.location.reload()}>
            Reload the page
          </Button>
        </p>
      </Alert>
    )
  }
}

export default ErrorBoundary
