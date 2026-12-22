import { expect, test } from "@playwright/test";

test("hero is readable with reduced motion enabled", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/classic");

  await expect(
    page.getByRole("heading", { level: 1, name: "Frank Ncube" }),
  ).toBeVisible();
  await expect(
    page.getByText(/studying Computer Information Sciences/i),
  ).toBeVisible();
  await expect(
    page.getByRole("img", { name: "Portrait of Frank Ncube" }),
  ).toBeVisible();
});

test("primary actions are keyboard reachable", async ({
  page,
  browserName,
}) => {
  // WebKit's default Tab order excludes links (it only includes them once
  // the OS-level "Full Keyboard Access" preference is on, matching real
  // Safari's default and not something a page can control). Chromium and
  // Firefox both tab through links by default, so this verifies the
  // interaction on the engines where it reflects a real user's Tab order.
  test.skip(
    browserName === "webkit",
    "WebKit excludes links from the default Tab order without the OS-level Full Keyboard Access preference enabled",
  );

  await page.goto("/classic");

  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toBeVisible();

  for (let i = 0; i < 12; i += 1) {
    const text = await page.locator(":focus").textContent();

    if (text?.includes("See my best work")) break;

    await page.keyboard.press("Tab");
  }

  await expect(page.locator(":focus")).toContainText("See my best work");
});

test("hero portrait exposes meaningful alt text and is not hidden from assistive tech", async ({
  page,
}) => {
  await page.goto("/classic");

  const portrait = page.getByRole("img", { name: "Portrait of Frank Ncube" });
  await expect(portrait).toBeVisible();
  await expect(portrait).toHaveAttribute("alt", "Portrait of Frank Ncube");

  const isAriaHidden = await portrait.evaluate(
    (el) => el.closest('[aria-hidden="true"]') !== null,
  );
  expect(isAriaHidden).toBe(false);
});

test("Triage360 architecture flow exposes a complete plain-language label", async ({
  page,
}) => {
  await page.goto("/projects/triage360");

  const flow = page.getByRole("img", {
    name: /Incoming ticket to Domain classification to Risk evaluation to Documentation retrieval to AI-assisted response or human escalation to Persistence and history/i,
  });

  await expect(flow).toBeVisible();

  // The full-stack app uses keyword-overlap retrieval, not TF-IDF — only the
  // separate Python prototype implements TF-IDF. The architecture-flow stage
  // must not claim otherwise.
  const flowLabel = await flow.getAttribute("aria-label");
  expect(flowLabel).not.toMatch(/TF-IDF/i);
});

test("reduced motion keeps revealed sections immediately visible", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/classic");

  const contact = page.locator("#contact");
  await contact.scrollIntoViewIfNeeded();
  await expect(contact).toBeVisible();

  const opacity = await contact.evaluate(
    (el) => getComputedStyle(el).opacity,
  );
  expect(Number(opacity)).toBeGreaterThan(0.9);
});

test("project archive filter buttons meet the 44px touch-target minimum", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/projects");

  const buttons = page
    .getByRole("group", { name: /filter projects by category/i })
    .getByRole("button");
  const count = await buttons.count();

  for (let i = 0; i < count; i += 1) {
    const box = await buttons.nth(i).boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
});

test("header stops and hero buttons are easy to tap on the narrowest phones", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/classic");
  await page.evaluate(() => document.fonts.ready);

  const links = page.locator("header nav a, .night-hero a");
  await expect(links).toHaveCount(8);
  for (const link of await links.all()) {
    const box = await link.boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);
  }
});
