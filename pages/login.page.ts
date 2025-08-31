import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.locator("input[name='username']");
    this.password = page.locator("input[name='password']");
    this.loginBtn = page.locator("input[value='Log In']");
    this.logoutLink = page.locator("a:has-text('Log Out')");
  }

  async gotoLogin() {
    await this.page.goto("/index.htm");
  }

  async login(user: string, pass: string) {
    await this.type(this.username, user);
    await this.type(this.password, pass);
    await this.click(this.loginBtn);
  }

  async isLoggedIn() {
    return await this.logoutLink.isVisible();
  }
}
