import { test } from "@playwright/test";

test("bai 1", async ({ page }) => {
  await test.step("Di toi trang chu", async () => {
    await page.goto("https://material.playwrightvn.com/");
  });
  await test.step("Click vao register page", async () => {
    await page
      .getByRole("link", {
        name: "Bài học 1: Register Page (có đủ các element)",
      })
      .click();
  });
  await test.step("Dien vao username", async () => {
    await page.getByRole("textbox", { name: "username" }).fill("Long");
  });
  await test.step("Dien vao email", async () => {
    await page.getByRole("textbox", { name: "email" }).fill("123@mail.com");
  });
  await test.step("Dien vao gender", async () => {
    await page.locator("//input[@id='male']").check();
  });
  await test.step("Dien vao hobbies", async () => {
    await page.locator("//input[@id='reading']").check();
  });
  await test.step("Dien vao interests", async () => {
    await page.locator("//select[@id='interests']").selectOption("technology");
  });
  await test.step("Dien vao country", async () => {
    await page.locator("//select[@id='country']").selectOption("usa");
  });
  await test.step("Dien vao dateofbirth", async () => {
    await page.locator("//input[@id='dob']").fill("1996-06-07");
  });
  await test.step("Dien vao profile picture", async () => {
    await page
      .locator("//input[@id='profile']")
      .setInputFiles("lesson-05/Cat03.jpg");
  });
  await test.step("Dien vao bio", async () => {
    await page.getByRole("textbox", { name: "bio" }).fill("xinchaovietnam");
  });
});
