import { expect, test } from '@playwright/test'

// Live-app pages need the Project Hub feed. When it can't be reached (for
// example offline) the page is a 404 and these checks are skipped.
test('a live-app page has the full case-study layout and keeps Try it live', async ({ page }) => {
  const response = await page.goto('/apps/trafficflow')
  test.skip(response?.status() === 404, 'Project Hub feed not reachable')

  await expect(page.getByRole('heading', { level: 1, name: 'TrafficFlow' })).toBeVisible()
  const glance = page.getByRole('definition').filter({ hasText: 'Pyodide' })
  await expect(glance).toBeVisible()
  for (const heading of ['Problem', 'The system', 'Product walkthrough', 'Architecture', 'Engineering decisions', 'Scope and limits']) {
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible()
  }
  await expect(page.getByRole('link', { name: 'Try TrafficFlow live (opens in a new tab)' })).toHaveAttribute('target', '_blank')
  await expect(page.locator('main footer').getByRole('link', { name: /Next app/ })).toBeVisible()
})
