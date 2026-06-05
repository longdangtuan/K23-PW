import { test, expect } from "@playwright/test";

test("bai 1", async ({ page }) => {
  await test.step("Di toi trang chu", async () => {
    await page.goto("https://material.playwrightvn.com/");
  });
  await test.step("Click vao form", async () => {
    await page.locator("//a[@href='01-xpath-register-page.html']").click();
  });
  await test.step("Dien vao username: xinchaovietnam", async () => {
    await page.locator("//input[@id='username']").fill("xinchaovietnam");
    await page
      .locator("//input[@id='email']")
      .pressSequentially("xinchaovietnam", { delay: 200 });
  });
});
