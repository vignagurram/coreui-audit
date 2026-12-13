import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
import { SCREENS, openScreen, signIn } from './helpers.mjs'

// The same rules as the "before" audit: WCAG 2.1 level A and AA, best practices off.
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']
const OUTPUT = new URL('../../audit/after/', import.meta.url)

const summarise = (violations) =>
  violations.map((violation) => `${violation.id}: ${violation.nodes.length} element(s)`)

const scan = async (page, name) => {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze()
  mkdirSync(OUTPUT, { recursive: true })
  writeFileSync(
    new URL(`axe-${name}.json`, OUTPUT),
    JSON.stringify(
      {
        screen: name,
        url: page.url(),
        rules: TAGS,
        violationCount: results.violations.reduce((sum, v) => sum + v.nodes.length, 0),
        violations: results.violations,
        passedRules: results.passes.length,
      },
      null,
      2,
    ) + '\n',
  )
  return results
}

for (const screen of SCREENS) {
  test(`${screen.heading} has no WCAG 2.1 AA violations`, async ({ page }) => {
    await openScreen(page, screen)
    const results = await scan(page, screen.name)
    expect(summarise(results.violations)).toEqual([])
  })
}

test('Add user with errors showing has no violations', async ({ page }) => {
  await signIn(page)
  await page.goto('/#/users/new')
  await page.getByRole('button', { name: 'Add user' }).click()
  await expect(page.getByText('The user was not added')).toBeVisible()
  const results = await scan(page, 'add-user-errors')
  expect(summarise(results.violations)).toEqual([])
})

test('Sign in with errors showing has no violations', async ({ page }) => {
  await page.goto('/#/login')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByText('Enter your email address.')).toBeVisible()
  const results = await scan(page, 'sign-in-errors')
  expect(summarise(results.violations)).toEqual([])
})

test('Users with the reset dialog open has no violations', async ({ page }) => {
  await signIn(page)
  await page.goto('/#/users')
  await page.getByRole('button', { name: 'Reset to sample data' }).click()
  await expect(page.getByRole('dialog', { name: 'Reset to sample data?' })).toBeVisible()
  const results = await scan(page, 'users-dialog')
  expect(summarise(results.violations)).toEqual([])
})

test('Dashboard with the chart table open has no violations', async ({ page }) => {
  await signIn(page)
  await page.goto('/#/dashboard')
  await page.getByText('View the chart data as a table').click()
  const results = await scan(page, 'dashboard-chart-table')
  expect(summarise(results.violations)).toEqual([])
})
