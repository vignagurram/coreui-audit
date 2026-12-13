const AppInput = ({ label, id, error, hint, required = false, className = '', ...props }) => {
  const inputId = id || props.name

  return (
    <div className="app-input-group">
      {label && (
        <label className="app-input-label" htmlFor={inputId}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
      )}

      <input
        id={inputId}
        className={`app-input ${error ? 'app-input--error' : ''} ${className}`}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        {...props}
      />

      {error && (
        <p className="app-input-error" id={`${inputId}-error`}>
          {error}
        </p>
      )}

      {!error && hint && (
        <p className="app-input-hint" id={`${inputId}-hint`}>
          {hint}
        </p>
      )}
    </div>
  )
}

export default AppInput
