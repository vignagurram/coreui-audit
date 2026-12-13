import { expect } from '@playwright/test'
import { SESSION_KEY } from '../../src/app/auth.mjs'
import { PATHS } from '../../src/app/navigation.mjs'

/** The four reworked screens. `auth` says whether a signed-in session is needed. */
export const SCREENS = [
  { name: 'dashboard', heading: 'Dashboard', path: PATHS.dashboard, auth: true },
  { name: 'users', heading: 'Users', path: PATHS.users, auth: true },
  { name: 'add-user', heading: 'Add user', path: PATHS.addUser, auth: true },
  { name: 'sign-in', heading: 'Sign in', path: PATHS.login, auth: false },
]

/** Starts the page already signed in, without going through the sign-in form. */
export const signIn = async (page) => {
  await page.addInitScript((key) => {
    window.sessionStorage.setItem(key, JSON.stringify({ email: 'demo@example.com' }))
  }, SESSION_KEY)
}

/** Opens a screen and waits until it has finished drawing. */
export const openScreen = async (page, screen) => {
  if (screen.auth) await signIn(page)
  await page.goto(`/#${screen.path}`)
  await expect(page.getByRole('heading', { level: 1, name: screen.heading })).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  if (screen.name === 'dashboard') {
    await page.waitForFunction(() => {
      const canvas = document.querySelector('canvas')
      return canvas !== null && canvas.width > 0
    })
  }
}
