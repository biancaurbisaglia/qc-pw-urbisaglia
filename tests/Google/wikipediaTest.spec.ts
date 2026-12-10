import { test, expect } from "@playwright/test";

test.describe("Wikipedia Tests", { tag: "@wiki" }, () => {
  test("should load the Wikipedia homepage", async ({ page }) => {
    await page.goto("https://www.wikipedia.org/");
    await expect(page).toHaveTitle(/Wikipedia/);
  });
});