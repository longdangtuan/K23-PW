import { test } from "@playwright/test";

test("bai 2", async ({ page }) => {
  await test.step("Di toi trang chu", async () => {
    await page.goto("https://material.playwrightvn.com/");
  });
  await test.step("Click vao todo page", async () => {
    await page
      .getByRole("link", {
        name: "Bài học 3: Todo page",
      })
      .click();
  });
  await test.step("Them moi 100 todo item", async () => {
    for (let i = 0; i < 100; i++) {
      await page.getByPlaceholder("Enter a new task").fill(`Todo<${i}>`);
      await page.getByText("Add Task").click();
    }
  });

  await test.step("Xoa todo so le", async () => {
    page.on("dialog", async (dialog) => {
      dialog.accept();
    });
    for (let i = 0; i < 100; i++) {
      if (i % 2 !== 0) {
        await page.locator(`//button[@id='todo-${i}--delete']`).click();
      }
    }
  });
});
