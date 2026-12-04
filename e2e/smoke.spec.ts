import { expect, test } from "@playwright/test";

test("FRANK.OS editorial homepage loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Frank Ncube", level: 1 })).toBeVisible();
  await expect(page.getByText("SYSTEM ONLINE")).toBeVisible();
  await expect(page.getByRole("button", { name: "ABOUT" })).toBeVisible();
  await expect(page.getByLabel("Enter a portfolio command")).toBeVisible();
  const command = page.getByLabel("Enter a portfolio command");
  await command.fill("about");
  await command.press("Enter");
  await expect(page.getByText(/Based in United States/)).toBeVisible();
});

test("terminal commands show the curated projects and Project Hub link", async ({ page }) => {
  await page.goto("/");
  const command = page.getByLabel("Enter a portfolio command");
  await command.fill("projects");
  await command.press("Enter");
  await expect(page.getByText("SELECTED WORK (6)")).toBeVisible();
  await expect(page.getByRole("link", { name: "ShopAccess AI" })).toBeVisible();
  await expect(page.getByRole("button", { name: "hub", exact: true })).toBeVisible();
});

test("Tab completes a partly typed command", async ({ page }) => {
  await page.goto("/");
  const command = page.getByLabel("Enter a portfolio command");
  await command.fill("exp");
  await command.press("Tab");
  await expect(command).toHaveValue("experience");
});
