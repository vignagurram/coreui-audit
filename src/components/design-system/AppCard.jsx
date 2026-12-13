const AppCard = ({ title, subtitle, children, actions, footer, className = '' }) => {
  return (
    <section className={`app-card ${className}`}>
      {(title || subtitle || actions) && (
        <div className="app-card-header">
          <div>
            {title && <h3 className="app-card-title">{title}</h3>}
            {subtitle && <p className="app-card-subtitle">{subtitle}</p>}
          </div>

          {actions && <div className="app-card-actions">{actions}</div>}
        </div>
      )}

      <div className="app-card-body">{children}</div>

      {footer && <div className="app-card-footer">{footer}</div>}
    </section>
  )
}

export default AppCard
