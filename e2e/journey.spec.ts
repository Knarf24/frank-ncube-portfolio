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

  for (const layer of await page.locator(".journey-stage, .journey-front").all()) {
    await expect(layer).toHaveAttribute("aria-hidden", "true");
    await expect(layer.locator("a, button")).toHaveCount(0);
  }

  await page.goto("/");
  await expect(page.locator(".journey-stage")).toHaveCount(0);
});

test("the trip starts at Victoria Falls and flies to the USA", async ({ page }) => {
  await page.goto("/classic");

  const stage = page.locator(".journey-stage").first();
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
    window.scrollTo({ top: top + window.innerHeight * 0.45, behavior: "instant" });
  });
  await expect(page.getByText("Zimbabwe to the USA")).toBeInViewport();
  await expect(plane.locator("img")).toBeInViewport({ ratio: 0.8 });
});

// The train has its own lane along the foot of the screen. Nothing readable may
// share its space, and it has to be in view everywhere except over the ocean.
for (const [width, height] of [[1366, 768], [390, 844]]) {
  test(`nothing covers the train at any point of the page (${width}x${height})`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/classic");
    // The scenery is placed once the page is interactive.
    await expect(page.locator(".journey")).toHaveAttribute("style", /--train-x/);
    await page.addStyleTag({ content: "html { scroll-behavior: auto !important; }" });

    const problems = await page.evaluate(async () => {
      const found = new Set<string>();
      const frame = () => new Promise((done) => requestAnimationFrame(done));
      const words = "main :is(h1, h2, h3, p, li, a, button, input, textarea, dt), footer :is(p, a)";
      for (let y = 0; y < document.documentElement.scrollHeight - innerHeight; y += innerHeight / 5) {
        scrollTo(0, y);
        await frame();
        await frame();
        const train = document.querySelector(".journey-train img")!.getBoundingClientRect();
        const sky = document.querySelector("[data-sky]");
        const flying = sky !== null && getComputedStyle(sky).visibility === "visible";
        if (!flying && (train.right < 0 || train.left > innerWidth || train.top > innerHeight)) {
          found.add(`train out of view at ${Math.round(y)}`);
        }
        for (const el of document.querySelectorAll<HTMLElement>(words)) {
          const scene = el.closest<HTMLElement>("[data-in-scene]");
          if (scene && Number(getComputedStyle(scene).opacity) < 0.05) continue;
          const box = el.getBoundingClientRect();
          // Text on a sheet is hidden once it is behind the sheet's lane.
          const lane = el.closest("[data-sheet]")?.querySelector(".journey-lane")?.getBoundingClientRect();
          const bottom = Math.min(box.bottom, lane?.top ?? Infinity);
          const apart = box.right <= train.left || box.left >= train.right || box.top >= train.bottom || bottom <= train.top + 2;
          if (!apart && bottom > box.top) found.add(`${el.textContent?.trim().slice(0, 40)} at ${Math.round(y)}`);
        }
      }
      return [...found];
    });
    expect(problems).toEqual([]);
  });
}

test("the scenery holds still for visitors who prefer reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/classic");

  const moving = await page.locator(".journey").evaluate(
    (journey) =>
      [...journey.querySelectorAll(".journey-stage, .journey-front")]
        .flatMap((layer) => layer.getAnimations({ subtree: true }))
        .filter((a) => a.playState === "running").length,
  );
  expect(moving).toBe(0);
});
