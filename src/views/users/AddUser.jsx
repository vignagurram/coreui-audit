import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input, PageHeader } from '../../design-system'
import { addUsers, useUsers } from '../../app/usersStore'
import {
  COUNTRIES,
  ROLES,
  STATUSES,
  TEAMS,
  validateUser,
  nextUserId,
} from '../../app/userSchema.mjs'
import { PATHS } from '../../app/navigation.mjs'
import { usePageTitle } from '../../app/usePageTitle'

const initialForm = {
  name: '',
  email: '',
  role: 'Viewer',
  team: 'Support',
  country: 'India',
  status: 'Invited',
  lastActive: '',
  storageUsed: '0',
  notes: '',
}

const AddUser = () => {
  usePageTitle('Add user')

  const navigate = useNavigate()
  const users = useUsers()

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const { errors: validationErrors, user } = validateUser(form, {
      existingEmails: users.map((item) => item.email),
    })

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    addUsers([
      {
        ...user,
        id: nextUserId(users),
      },
    ])

    navigate(PATHS.users)
  }

  const renderSelect = (name, label, options) => (
    <div className="ds-field">
      <label className="ds-field__label" htmlFor={name}>
        {label}
      </label>
      <select
        id={name}
        name={name}
        className="ds-input"
        value={form[name]}
        onChange={updateField}
        aria-invalid={errors[name] ? 'true' : undefined}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        required
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {errors[name] && (
        <p id={`${name}-error`} className="ds-field__error">
          {errors[name]}
        </p>
      )}
    </div>
  )

  return (
    <main>
      <PageHeader
        title="Add user"
        description="Add a new member to your team and configure their access."
      />

      <section className="ds-section" aria-label="New user details">
        <form onSubmit={handleSubmit} noValidate>
          <div className="ds-form-grid">
            <Input
              label="Full name"
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={updateField}
              error={errors.name}
              required
            />

            <Input
              label="Email address"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={updateField}
              error={errors.email}
              required
            />

            {renderSelect('role', 'Role', ROLES)}
            {renderSelect('team', 'Team', TEAMS)}
            {renderSelect('country', 'Country', COUNTRIES)}
            {renderSelect('status', 'Account status', STATUSES)}

            <Input
              label="Storage used"
              name="storageUsed"
              type="number"
              min="0"
              max="100"
              suffix={<span aria-hidden="true">%</span>}
              value={form.storageUsed}
              onChange={updateField}
              error={errors.storageUsed}
              hint="Enter a value between 0 and 100."
            />
          </div>

          <div className="ds-field">
            <label className="ds-field__label" htmlFor="notes">
              Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              className="ds-input"
              rows={4}
              maxLength={200}
              value={form.notes}
              onChange={updateField}
              aria-invalid={errors.notes ? 'true' : undefined}
              aria-describedby={errors.notes ? 'notes-error' : undefined}
            />
            {errors.notes && (
              <p id="notes-error" className="ds-field__error">
                {errors.notes}
              </p>
            )}
            <p>Maximum 200 characters.</p>
          </div>

          <div className="ds-form-actions">
            <Button type="button" variant="secondary" onClick={() => navigate(PATHS.users)}>
              Cancel
            </Button>
            <Button type="submit">Add user</Button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default AddUser
