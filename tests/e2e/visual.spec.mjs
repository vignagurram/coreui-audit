import { expect, test } from '@playwright/test'
import { SCREENS, openScreen } from './helpers.mjs'

// Full-page snapshots of the four reworked screens at 1440px wide.
// Create or refresh the baselines with: npm run test:visual:update
for (const screen of SCREENS) {
  test(`${screen.heading} looks the same as the saved snapshot`, async ({ page }) => {
    await openScreen(page, screen)
    await expect(page).toHaveScreenshot(`${screen.name}.png`, { fullPage: true })
  })
}

test('Dashboard on a phone looks the same as the saved snapshot', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openScreen(page, SCREENS[0])
  await expect(page).toHaveScreenshot('dashboard-mobile.png', { fullPage: true })
})
