import { expect, test } from '@playwright/test'

test('the classic page has every section, under one h1', async ({ page }) => {
  await page.goto('/classic')

  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  for (const name of [
    'Founder first, then engineer',
    'Six projects to start with',
    'One question, carried across an ocean',
    'The project map',
    'Work, study and skills',
    'Say hello',
  ]) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeAttached()
  }

  await expect(page.locator('#education').getByText('Livingstone College', { exact: true })).toBeAttached()
  await expect(page.getByText('Generative AI Foundations')).toBeAttached()
  await expect(page.locator('#skills')).toContainText('Python')
  for (const id of ['about', 'experience', 'contact']) {
    await expect(page.locator(`#${id}`)).toBeAttached()
  }
})

test('hero portrait renders with meaningful alt text', async ({ page }) => {
  await page.goto('/classic')

  const portrait = page.getByRole('img', { name: 'Portrait of Frank Ncube' })
  await expect(portrait).toBeVisible()
  await expect(portrait).toHaveAttribute(
    'src',
    /frank-ncube-portrait-cutout\.webp/,
  )
})

test('contact links point to the verified profiles', async ({ page }) => {
  await page.goto('/classic')

  const contactSection = page.locator('#contact')
  await expect(contactSection).toBeAttached()

  // Each action appears exactly once, so these locators are strict: a
  // duplicate link would make them fail.
  await expect(
    contactSection.getByRole('link', { name: /LinkedIn/i }),
  ).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/frank-ncube-417a52338',
  )

  await expect(
    contactSection.getByRole('link', { name: /GitHub/i }),
  ).toHaveAttribute('href', 'https://github.com/Knarf24')

  await expect(
    contactSection.getByRole('link', { name: /Devpost/i }),
  ).toHaveAttribute('href', 'https://devpost.com/Knarf24')

  await expect(
    contactSection.getByRole('link', { name: 'Email me' }),
  ).toHaveAttribute('href', 'mailto:frankdumoluhle24@gmail.com')

  await expect(
    contactSection.getByRole('link', { name: /View resume/i }),
  ).toHaveAttribute('href', '/resume')
})

test('header navigation from a non-home route returns to homepage sections', async ({
  page,
}) => {
  await page.goto('/projects')

  await page.getByRole('link', { name: 'Best work' }).click()
  await expect(page).toHaveURL(/\/classic#work$/)
  await expect(page.locator('#work')).toBeAttached()

  await page.goto('/resume')

  await page.getByRole('link', { name: 'My story' }).click()
  await expect(page).toHaveURL(/\/classic#story$/)
  await expect(page.locator('#story')).toBeAttached()
})

test('resume route offers the permanent resume PDF for viewing and download', async ({
  page,
}) => {
  await page.goto('/resume')

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'Resume',
    }),
  ).toBeVisible()

  const openLink = page.getByRole('link', { name: 'Open resume PDF' })
  await expect(openLink).toHaveAttribute(
    'href',
    '/resume/Frank_Dumoluhle_Ncube_Resume.pdf',
  )

  const downloadLink = page.getByRole('link', { name: 'Download PDF' })
  await expect(downloadLink).toHaveAttribute(
    'href',
    '/resume/Frank_Dumoluhle_Ncube_Resume.pdf',
  )
  await expect(downloadLink).toHaveAttribute(
    'download',
    'Frank_Dumoluhle_Ncube_Resume.pdf',
  )

  const embeddedViewer = page.locator('object[type="application/pdf"]')
  await expect(embeddedViewer).toHaveAttribute(
    'data',
    '/resume/Frank_Dumoluhle_Ncube_Resume.pdf',
  )
  await expect(embeddedViewer).toHaveAttribute('title', /resume/i)

  await expect(
    page.getByRole('link', { name: /GitHub/i }),
  ).toHaveAttribute(
    'href',
    'https://github.com/Knarf24',
  )

  await expect(
    page.getByRole('link', { name: /LinkedIn/i }),
  ).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/frank-ncube-417a52338',
  )

  await expect(
    page.getByRole('link', { name: /Devpost/i }),
  ).toHaveAttribute('href', 'https://devpost.com/Knarf24')

  await expect(
    page.getByRole('link', { name: /Back to homepage/i }),
  ).toHaveAttribute('href', '/')
})

test('resume route falls back to explicit open/download actions on narrow mobile viewports', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/resume')

  await expect(
    page.locator('object[type="application/pdf"]'),
  ).not.toBeVisible()

  await expect(
    page.getByRole('link', { name: 'Open resume PDF' }),
  ).toBeVisible()
  await expect(
    page.getByRole('link', { name: 'Download PDF' }),
  ).toBeVisible()
  await expect(
    page.getByText(/Inline preview isn.t available on this device/i),
  ).toBeVisible()
})

test('six projects are listed, and the rest are one step away', async ({ page }) => {
  await page.goto('/classic')

  await expect(page.locator('#work').getByRole('heading', { level: 3 })).toHaveText([
    'TrafficFlow',
    'EtenMall',
    'Potluck',
    'ShopAccess AI',
    'Security Watch',
    'Horizon Desk',
  ])
  await expect(
    page.locator('#map').getByRole('link', { name: 'Open the project map' }),
  ).toHaveAttribute('href', 'https://knarf24.github.io/project-hub/')
})

test('experience entries show their dates', async ({ page }) => {
  await page.goto('/classic')

  const experience = page.locator('#experience')
  await expect(experience.getByText('May 2024 — Present')).toBeVisible()
  await expect(experience.getByText('Feb 2026 — Present')).toBeVisible()
})

test('the footer links to the portfolio source repository', async ({ page }) => {
  await page.goto('/classic')

  await expect(
    page.locator('footer').getByRole('link', { name: /source code on GitHub/i }),
  ).toHaveAttribute('href', 'https://github.com/Knarf24/frank-ncube-portfolio')
})
