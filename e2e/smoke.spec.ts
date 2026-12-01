import { expect, test } from "@playwright/test";

test("FRANK.OS terminal homepage loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".frank-os-titlebar").getByText("FRANK.OS")).toBeVisible();
  await expect(page.getByLabel("Enter a portfolio command")).toBeVisible();
  await expect(page.getByText("United States")).toBeVisible();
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
