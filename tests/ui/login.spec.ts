import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/login.page";
import { config } from "../../utils/config";

test.describe("Login Tests @smoke", () => {
  test("Valid login", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoLogin();
    await loginPage.login(config.users.default.username, config.users.default.password);
    await expect(loginPage.logoutLink).toBeVisible();
  });

  test("Invalid login", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoLogin();
    await loginPage.login("wrong", "wrong");
    await expect(page.locator(".error")).toBeVisible();
  });
});
