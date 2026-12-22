import { expect, test } from "@playwright/test";

test("the train line has a treehouse stop that leads into Project Hub", async ({ page }) => {
  await page.goto("/classic");

  await page
    .getByRole("navigation", { name: "Primary navigation" })
    .getByRole("link", { name: "Treehouse" })
    .click();
  await expect(page).toHaveURL(/#treehouse$/);

  const stop = page.locator("#treehouse");
  await expect(stop.getByRole("heading", { name: "Treehouse stop" })).toBeInViewport();

  const door = stop.getByRole("link", { name: "Step inside the Project Hub" });
  await expect(door).toBeInViewport();
  await expect(door).toHaveAttribute("href", "https://knarf24.github.io/project-hub/");
  // The hub has its own way back to this stop, so it opens in the same tab.
  await expect(door).not.toHaveAttribute("target", /.*/);
});

test("the painted scenery stays out of the way", async ({ page }) => {
  await page.goto("/classic");

  const stage = page.locator(".journey-stage");
  await expect(stage).toHaveAttribute("aria-hidden", "true");
  await expect(stage.locator("a, button")).toHaveCount(0);

  await page.goto("/");
  await expect(page.locator(".journey-stage")).toHaveCount(0);
});

test("the trip starts at Victoria Falls and flies to the USA", async ({ page }) => {
  await page.goto("/classic");

  const stage = page.locator(".journey-stage");
  const plane = stage.locator(".journey-plane");
  const water = stage.locator(".journey-water i").first();
  await expect(water).toHaveCSS("animation-name", "journey-fall");
  // Artwork further down the line is not downloaded with the first screen.
  await expect(plane).toHaveCount(0);

  await page.locator("#departure").scrollIntoViewIfNeeded();
  await expect(page.getByText("Victoria Falls, Zimbabwe")).toBeVisible();

  await page.evaluate(() => {
    const flight = document.getElementById("flight")!;
    const top = flight.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + window.innerHeight * 0.55, behavior: "instant" });
  });
  await expect(page.getByText("Zimbabwe to the USA")).toBeInViewport();
  await expect(plane.locator("img")).toBeInViewport({ ratio: 0.8 });
});

test("the scenery holds still for visitors who prefer reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/classic");

  const moving = await page.locator(".journey-stage").evaluate(
    (stage) => stage.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length,
  );
  expect(moving).toBe(0);
});
