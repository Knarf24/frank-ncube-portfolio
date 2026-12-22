import { expect, test } from '@playwright/test'

// Sections are server-rendered fully visible. They only get hidden after
// React hydrates, so nothing may stay hidden when JavaScript is off.
test.use({ javaScriptEnabled: false })

test('every revealed section is visible with JavaScript disabled', async ({
  page,
}) => {
  // Without JavaScript every image loads at once, and a slow one can stall the
  // page load. This test only checks headings and sections, so skip them.
  await page.route('**/_next/image**', (route) => route.abort())

  await page.goto('/classic')

  for (const name of [
    'Six projects to start with',
    'Founder first, then engineer',
    'Work, study and skills',
    'Say hello',
    // Without JavaScript the story shows every chapter, not only the first.
    'My first company was a WiFi hotspot',
    'Next, machine learning scientist',
  ]) {
    await expect(page.getByRole('heading', { name })).toBeVisible()
  }

  // The wrapper around each section must be fully opaque and untransformed.
  const wrappers = page
    .locator('#work, #about, #contact')
    .locator('xpath=..')
  expect(await wrappers.count()).toBe(3)
  for (const state of await wrappers.evaluateAll((els) =>
    els.map((el) => {
      const style = getComputedStyle(el)
      return { opacity: style.opacity, transform: style.transform }
    }),
  )) {
    expect(state).toEqual({ opacity: '1', transform: 'none' })
  }

  // The project links are real, clickable links without any script.
  await expect(
    page.getByRole('link', { name: 'ShopAccess AI: why I built it and what it does' }),
  ).toHaveAttribute('href', '/projects/shopaccess-ai')
})
