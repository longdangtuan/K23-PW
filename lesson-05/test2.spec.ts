import { test } from "@playwright/test";

test("bai 2", async ({ page }) => {
  await test.step("Di toi trang chu", async () => {
    await page.goto("https://material.playwrightvn.com/");
  });
  await test.step("Click vao product page", async () => {
    await page
      .getByRole("link", {
        name: "Bài học 2: Product page",
      })
      .click();
  });
  await test.step("Chon san pham 1", async () => {
    await page
      .locator("//button[@data-product-id='1']")
      .click({ clickCount: 2 });
  });
  await test.step("Chon san pham 2", async () => {
    await page
      .locator("//button[@data-product-id='2']")
      .click({ clickCount: 3 });
  });
  await test.step("Chon san pham 3", async () => {
    await page.locator("//button[@data-product-id='3']").click();
  });
});
