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
