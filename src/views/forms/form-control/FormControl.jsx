import { useState } from 'react'
import {
  Alert,
  Button,
  Card,
  Checkbox,
  Form,
  FormActions,
  Input,
  PageHeader,
  Select,
  Textarea,
  TextLink,
} from '../../../design-system'
import { logger } from '../../../app/logger.mjs'
import { PATHS } from '../../../app/navigation.mjs'
import { usePageTitle } from '../../../app/usePageTitle'
import { addUsers, useUsers } from '../../../app/usersStore'
import {
  COUNTRIES,
  NOTES_MAX,
  ROLES,
  TEAMS,
  nextUserId,
  validateUser,
} from '../../../app/userSchema.mjs'

const EMPTY = {
  name: '',
  email: '',
  role: 'Viewer',
  team: '',
  country: '',
  notes: '',
  activate: false,
}

const FormControl = () => {
  usePageTitle('Add user')
  const users = useUsers()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [added, setAdded] = useState(null)

  const set = (key) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setValues((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const { errors: found, user } = validateUser(values, {
      existingEmails: users.map((existing) => existing.email),
    })
    if (!values.team) found.team = 'Select a team.'
    if (!values.country) found.country = 'Select a country.'

    if (Object.keys(found).length > 0) {
      setErrors(found)
      setAdded(null)
      // Move focus to the first field with a problem once the errors are on screen.
      requestAnimationFrame(() => form.querySelector('[aria-invalid="true"]')?.focus())
      return
    }

    const newUser = {
      ...user,
      id: nextUserId(users),
      status: values.activate ? 'Active' : 'Invited',
    }
    addUsers([newUser])
    logger.info(`Added user ${newUser.id}`)
    setAdded(newUser)
    setErrors({})
    setValues(EMPTY)
  }

  const problems = Object.values(errors)

  return (
    <>
      <PageHeader
        title="Add user"
        description="Give someone access to this console. They appear in the Users list straight away."
      />

      <Card narrow title="User details" description="Fields marked required must be filled in.">
        <Form onSubmit={handleSubmit}>
          {added ? (
            <Alert variant="success" title={`${added.name} was added`}>
              <p>
                They have the role {added.role} and the status {added.status}.{' '}
                <TextLink to={PATHS.users}>View all users</TextLink>
              </p>
            </Alert>
          ) : null}
          {problems.length > 0 ? (
            <Alert variant="danger" title="The user was not added">
              <p>Fix the fields marked below, then try again.</p>
            </Alert>
          ) : null}

          <Input
            label="User ID"
            hint="Assigned automatically."
            value={nextUserId(users)}
            readOnly
          />
          <Input
            label="Full name"
            required
            autoComplete="off"
            value={values.name}
            onChange={set('name')}
            error={errors.name}
          />
          <Input
            label="Email address"
            required
            type="email"
            autoComplete="off"
            hint="Use the person’s work email, for example name@company.com."
            value={values.email}
            onChange={set('email')}
            error={errors.email}
          />
          <Select
            label="Role"
            required
            hint="Admins can add users. Editors can change content. Viewers can only read."
            options={ROLES}
            value={values.role}
            onChange={set('role')}
            error={errors.role}
          />
          <Select
            label="Team"
            required
            placeholder="Select a team"
            options={TEAMS}
            value={values.team}
            onChange={set('team')}
            error={errors.team}
          />
          <Select
            label="Country"
            required
            placeholder="Select a country"
            options={COUNTRIES}
            value={values.country}
            onChange={set('country')}
            error={errors.country}
          />
          <Textarea
            label="Notes"
            hint="Optional. Anything the team should know about this person."
            maxLength={NOTES_MAX}
            value={values.notes}
            onChange={set('notes')}
            error={errors.notes}
          />
          <Checkbox
            label="Activate this user now"
            hint="If this is off, the user is added with the status Invited."
            checked={values.activate}
            onChange={set('activate')}
          />

          <FormActions>
            <Button type="submit">Add user</Button>
            <Button variant="secondary" to={PATHS.users}>
              Back to users
            </Button>
          </FormActions>
        </Form>
      </Card>
    </>
  )
}

export default FormControl
