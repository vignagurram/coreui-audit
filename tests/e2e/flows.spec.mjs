import { expect, test } from '@playwright/test'
import { fileURLToPath } from 'node:url'
import { signIn } from './helpers.mjs'

const fixture = (name) => fileURLToPath(new URL(`../fixtures/${name}`, import.meta.url))

test.describe('signing in and out', () => {
  test('someone who is not signed in is sent to the sign-in page', async ({ page }) => {
    await page.goto('/#/dashboard')
    await expect(page.getByRole('heading', { level: 1, name: 'Sign in' })).toBeVisible()
  })

  test('empty and invalid details show clear messages and move focus', async ({ page }) => {
    await page.goto('/#/login')
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page.getByText('Enter your email address.')).toBeVisible()
    await expect(page.getByText('Enter your password.')).toBeVisible()
    await expect(page.getByLabel(/^Email address/)).toBeFocused()

    await page.getByLabel(/^Email address/).fill('demo@example.com')
    await page.getByLabel(/^Password/).fill('short')
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page.getByText('Use at least 8 characters.')).toBeVisible()
  })

  test('the password can be shown and hidden', async ({ page }) => {
    await page.goto('/#/login')
    const toggle = page.getByRole('button', { name: 'Show password' })
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByLabel(/^Password/)).toHaveAttribute('type', 'text')
  })

  test('valid details sign in, and Sign out returns to the sign-in page', async ({ page }) => {
    await page.goto('/#/login')
    await page.getByLabel(/^Email address/).fill('demo@example.com')
    await page.getByLabel(/^Password/).fill('longenough1')
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible()

    await page.getByRole('button', { name: 'Sign out' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Sign in' })).toBeVisible()
  })
})

test.describe('page structure and keyboard', () => {
  test.beforeEach(async ({ page }) => {
    await signIn(page)
    await page.goto('/#/dashboard')
    await expect(page.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeVisible()
  })

  test('there is one of each landmark', async ({ page }) => {
    await expect(page.getByRole('main')).toHaveCount(1)
    await expect(page.getByRole('banner')).toHaveCount(1)
    await expect(page.getByRole('contentinfo')).toHaveCount(1)
    await expect(page.getByRole('navigation', { name: 'Main' })).toHaveCount(1)
  })

  test('the skip link moves focus to the page content without changing the route', async ({
    page,
  }) => {
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('main')).toBeFocused()
    await expect(page).toHaveURL(/#\/dashboard$/)
  })

  test('the chart has a text summary and a data table', async ({ page }) => {
    await expect(page.getByRole('img', { name: /met the target in 2 of 7 months/ })).toBeVisible()
    await page.getByText('View the chart data as a table').click()
    await expect(
      page.getByRole('table', { name: 'Monthly visits, unique visitors and target' }),
    ).toBeVisible()
  })

  test('System status shows the app version and data', async ({ page }) => {
    await page.getByRole('button', { name: 'System status' }).click()
    const dialog = page.getByRole('dialog', { name: 'System status' })
    await expect(dialog.getByText('Users loaded')).toBeVisible()
    await expect(dialog.getByText('Available')).toBeVisible()
    await dialog.getByRole('button', { name: 'Close', exact: true }).click()
    await expect(dialog).toBeHidden()
  })
})

test.describe('adding a user', () => {
  test.beforeEach(async ({ page }) => {
    await signIn(page)
    await page.goto('/#/users/new')
    await expect(page.getByRole('heading', { level: 1, name: 'Add user' })).toBeVisible()
  })

  test('an empty form explains each problem and focuses the first field', async ({ page }) => {
    await page.getByRole('button', { name: 'Add user' }).click()
    await expect(
      page.getByRole('alert').filter({ hasText: 'The user was not added' }),
    ).toBeVisible()
    await expect(page.getByText('Select a team.')).toBeVisible()
    await expect(page.getByText('Select a country.')).toBeVisible()
    await expect(page.getByLabel(/^Full name/)).toBeFocused()
  })

  test('an email that already exists is rejected, in any letter case', async ({ page }) => {
    await page.getByLabel(/^Full name/).fill('Another Amelia')
    await page.getByLabel(/^Email address/).fill('AMELIA.BROOKS@example.com')
    await page.getByLabel(/^Team/).selectOption('Design')
    await page.getByLabel(/^Country/).selectOption('Canada')
    await page.getByRole('button', { name: 'Add user' }).click()
    await expect(page.getByText('A user with this email address already exists.')).toBeVisible()
  })

  test('a valid user is added and appears in the Users list', async ({ page }) => {
    await page.getByLabel(/^Full name/).fill('Test Person')
    await page.getByLabel(/^Email address/).fill('test.person@example.com')
    await page.getByLabel(/^Team/).selectOption('Design')
    await page.getByLabel(/^Country/).selectOption('Canada')
    await page.getByLabel('Activate this user now').check()
    await page.getByRole('button', { name: 'Add user' }).click()

    await expect(page.getByText('Test Person was added')).toBeVisible()
    await expect(page.getByLabel('User ID')).toHaveValue('U-014')

    await page.getByRole('link', { name: 'Users', exact: true }).click()
    await expect(page.getByText('Showing 13 of 13 users')).toBeVisible()
    await expect(page.getByRole('row', { name: /Test Person/ })).toBeVisible()
  })
})

test.describe('the Users list', () => {
  test.beforeEach(async ({ page }) => {
    await signIn(page)
    await page.goto('/#/users')
    await expect(page.getByText('Showing 12 of 12 users')).toBeVisible()
  })

  test('columns sort and report their order', async ({ page }) => {
    const header = page.getByRole('columnheader', { name: 'User' })
    await expect(header).toHaveAttribute('aria-sort', 'ascending')
    await header.getByRole('button').click()
    await expect(header).toHaveAttribute('aria-sort', 'descending')
  })

  test('searching filters the list, and an empty result offers a way out', async ({ page }) => {
    await page.getByLabel('Search users').fill('engineering')
    await expect(page.getByText('Showing 3 of 12 users')).toBeVisible()
    await page.getByLabel('Search users').fill('zzzz')
    await expect(page.getByText('No users match “zzzz”')).toBeVisible()
    await page.getByRole('button', { name: 'Clear the search' }).click()
    await expect(page.getByText('Showing 12 of 12 users')).toBeVisible()
  })

  test('a CSV file with problems imports nothing and names the rows', async ({ page }) => {
    await page.getByLabel('Choose a CSV or JSON file').setInputFiles(fixture('users-invalid.csv'))
    await expect(
      page.getByRole('alert').filter({ hasText: 'Nothing was imported from users-invalid.csv' }),
    ).toBeVisible()
    await expect(page.getByText(/Row 2:/)).toBeVisible()
    await expect(page.getByText(/Row 3:/)).toBeVisible()
    await expect(page.getByText('Showing 12 of 12 users')).toBeVisible()
  })

  test('a valid CSV imports, a repeat import adds nothing, and the data survives a reload', async ({
    page,
  }) => {
    const input = page.getByLabel('Choose a CSV or JSON file')
    await input.setInputFiles(fixture('users-valid.csv'))
    await expect(page.getByText('3 users imported from users-valid.csv')).toBeVisible()
    await expect(page.getByText('Showing 15 of 15 users')).toBeVisible()

    await input.setInputFiles(fixture('users-valid.csv'))
    await expect(page.getByText('There is nothing new in users-valid.csv')).toBeVisible()

    await page.reload()
    await expect(page.getByText('Showing 15 of 15 users')).toBeVisible()
  })

  test('a valid JSON file imports', async ({ page }) => {
    await page.getByLabel('Choose a CSV or JSON file').setInputFiles(fixture('users-valid.json'))
    await expect(page.getByText('2 users imported from users-valid.json')).toBeVisible()
  })

  test('Reset asks first, Escape cancels, and confirming restores the sample users', async ({
    page,
  }) => {
    await page.getByLabel('Choose a CSV or JSON file').setInputFiles(fixture('users-valid.csv'))
    await expect(page.getByText('Showing 15 of 15 users')).toBeVisible()

    await page.getByRole('button', { name: 'Reset to sample data' }).click()
    const dialog = page.getByRole('dialog', { name: 'Reset to sample data?' })
    await expect(dialog).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(page.getByText('Showing 15 of 15 users')).toBeVisible()

    await page.getByRole('button', { name: 'Reset to sample data' }).click()
    await page.getByRole('button', { name: 'Reset users' }).click()
    await expect(page.getByText('Showing 12 of 12 users')).toBeVisible()
  })
})
