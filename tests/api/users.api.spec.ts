import { test, expect } from "@playwright/test";

test.describe("API Users @api", () => {
  test("Get all users", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/users");
    expect(response.ok()).toBeTruthy();
    const users = await response.json();
    expect(users.length).toBeGreaterThan(0);
  });
});
