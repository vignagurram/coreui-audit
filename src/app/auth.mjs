// Demo sign-in. There is no backend, so a session is just an email kept in sessionStorage
// for the life of the browser tab. Any valid email and a password of 8+ characters signs in.

import { EMAIL_PATTERN } from './userSchema.mjs'

export const SESSION_KEY = 'ds-session'
export const MIN_PASSWORD_LENGTH = 8

const storage = () => {
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}

export const getSession = () => {
  const store = storage()
  if (!store) return null
  try {
    const session = JSON.parse(store.getItem(SESSION_KEY))
    return session && typeof session.email === 'string' ? session : null
  } catch {
    return null
  }
}

export const isSignedIn = () => getSession() !== null

/** Returns { errors } with a message per field, or { errors: {} } after signing in. */
export const signIn = (email, password) => {
  const errors = {}
  const cleanEmail = email.trim()
  if (!cleanEmail) errors.email = 'Enter your email address.'
  else if (!EMAIL_PATTERN.test(cleanEmail))
    errors.email = 'Enter an email address like name@company.com.'
  if (!password) errors.password = 'Enter your password.'
  else if (password.length < MIN_PASSWORD_LENGTH)
    errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`
  if (Object.keys(errors).length > 0) return { errors }

  const store = storage()
  if (!store)
    return { errors: { form: 'This browser is blocking storage, so sign-in cannot be kept.' } }
  store.setItem(SESSION_KEY, JSON.stringify({ email: cleanEmail }))
  return { errors: {} }
}

export const signOut = () => {
  const store = storage()
  if (store) store.removeItem(SESSION_KEY)
}
