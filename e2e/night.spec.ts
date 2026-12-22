import { expect, test } from "@playwright/test";

test("a project card opens a summary, Escape closes it, and focus returns", async ({ page }) => {
  await page.goto("/classic");

  const card = page.getByRole("link", { name: /^TrafficFlow:/ });
  await expect(card).toHaveAttribute("href", "/apps/trafficflow");
  await card.click();

  const dialog = page.getByRole("dialog", { name: "TrafficFlow" });
  await expect(dialog.getByRole("heading", { name: "What to know" })).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Case study" })).toHaveAttribute("href", "/apps/trafficflow");

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(card).toBeFocused();
});

test("the story moves by its lights and by its Next button", async ({ page }) => {
  await page.goto("/classic");
  const story = page.locator("#story");
  const title = story.getByRole("heading", { level: 3 });

  await expect(title).toHaveText("My first company was a WiFi hotspot");
  await story.getByRole("button", { name: /^Next:/ }).click();
  await expect(title).toHaveText("The network asked a question I couldn’t answer");
  await expect(title).toBeFocused();

  const light = story.getByRole("button", { name: "A line of cars at Chick-fil-A", exact: true });
  await light.click();
  await expect(title).toHaveText("A line of cars at Chick-fil-A");
  await expect(light).toHaveAttribute("aria-current", "step");
});

test("each district opens its part of the Project Hub", async ({ page }) => {
  await page.goto("/classic");
  for (const [name, hash] of [
    ["AI and data", "ai-and-data"],
    ["Web products", "web-products"],
    ["Cameras and sensors", "cameras-and-sensors"],
    ["Built with a team", "built-with-a-team"],
  ]) {
    await expect(page.locator("#map").getByRole("link", { name })).toHaveAttribute(
      "href",
      `https://knarf24.github.io/project-hub/#${hash}`,
    );
  }
});

test("the strip of results holds still for visitors who prefer reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/classic");
  const running = await page
    .locator(".night-strip")
    .evaluate((strip) => strip.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length);
  expect(running).toBe(0);
});
