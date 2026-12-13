// The user record, its allowed values and its validation.
// The Add user form and the CSV/JSON import both use validateUser(), so the rules never differ.

export const ROLES = ['Admin', 'Editor', 'Viewer']
export const STATUSES = ['Active', 'Invited', 'Suspended']
export const TEAMS = ['Design', 'Engineering', 'Finance', 'Support']
export const COUNTRIES = [
  'Australia',
  'Brazil',
  'Canada',
  'France',
  'Germany',
  'India',
  'Japan',
  'Poland',
  'Spain',
  'United Kingdom',
  'United States',
]

export const NOTES_MAX = 200
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

const isRealDate = (value) =>
  ISO_DATE.test(value) && !Number.isNaN(new Date(`${value}T00:00:00Z`).getTime())

const oneOf = (value, list) => list.find((item) => item.toLowerCase() === value.toLowerCase())

/**
 * Checks one user and returns { errors, user }.
 * errors is an object keyed by field name; it is empty when the user is valid.
 * user is the cleaned record (trimmed text, canonical spelling of options).
 */
export const validateUser = (input, { existingEmails = [] } = {}) => {
  const errors = {}
  const text = (key) => String(input[key] ?? '').trim()

  const name = text('name')
  if (!name) errors.name = 'Enter the person’s full name.'
  else if (name.length < 2 || name.length > 80) errors.name = 'Use between 2 and 80 characters.'

  const email = text('email').toLowerCase()
  if (!email) errors.email = 'Enter an email address.'
  else if (!EMAIL_PATTERN.test(email))
    errors.email = 'Enter an email address like name@company.com.'
  else if (existingEmails.some((existing) => existing.toLowerCase() === email))
    errors.email = 'A user with this email address already exists.'

  const pick = (key, list, fallback, label) => {
    const raw = text(key)
    if (!raw) return fallback
    const match = oneOf(raw, list)
    if (!match) errors[key] = `${label} must be one of: ${list.join(', ')}.`
    return match ?? raw
  }
  const role = pick('role', ROLES, 'Viewer', 'Role')
  const team = pick('team', TEAMS, 'Support', 'Team')
  const country = pick('country', COUNTRIES, 'United States', 'Country')
  const status = pick('status', STATUSES, 'Invited', 'Status')

  const lastActiveRaw = text('lastActive')
  let lastActive = null
  if (lastActiveRaw) {
    if (isRealDate(lastActiveRaw)) lastActive = lastActiveRaw
    else errors.lastActive = 'Use the date format YYYY-MM-DD.'
  }

  const storageRaw = text('storageUsed')
  let storageUsed = 0
  if (storageRaw) {
    const number = Number(storageRaw)
    if (Number.isFinite(number) && number >= 0 && number <= 100) storageUsed = number
    else errors.storageUsed = 'Storage used must be a number from 0 to 100.'
  }

  const notes = text('notes')
  if (notes.length > NOTES_MAX) errors.notes = `Use ${NOTES_MAX} characters or fewer.`

  return {
    errors,
    user: { name, email, role, team, country, status, lastActive, storageUsed, notes },
  }
}

/** "U-012" style ids. Returns the next free id for a list of users. */
export const nextUserId = (users) => {
  const highest = users.reduce((max, user) => {
    const match = /^U-(\d+)$/.exec(user.id)
    return match ? Math.max(max, Number(match[1])) : max
  }, 0)
  return `U-${String(highest + 1).padStart(3, '0')}`
}
