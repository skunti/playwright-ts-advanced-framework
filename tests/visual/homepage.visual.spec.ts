import { test, expect } from "@playwright/test";

test("Visual regression - homepage @visual", async ({ page }) => {
  await page.goto("https://parabank.parasoft.com/parabank/index.htm");
  expect(await page.screenshot()).toMatchSnapshot("homepage.png");
});
