import { test, expect } from "@playwright/test";
test.beforeEach("Go to Login page", async ({ page }) => {
  await page.goto(
    "https://pw-practice-dev.playwrightvn.com/wp-login.php?redirect_to=https%3A%2F%2Fpw-practice-dev.playwrightvn.com%2Fwp-admin%2F&reauth=1",
  );
});
test.describe("AUTH-Authentication", async () => {
  test("@AUTH_001 - Login fail", async ({ page }) => {
    await test.step("Input wrong user name, password", async () => {
      await page
        .getByRole("textbox", { name: "Username or Email Address" })
        .fill("Klein");
      await page.getByRole("textbox", { name: "Password" }).fill("The Fool");
      await expect(
        page.getByRole("textbox", { name: "Username or Email Address" }),
      ).toHaveValue("Klein");
      await expect(page.getByRole("textbox", { name: "Password" })).toHaveValue(
        "The Fool",
      );
    });
    await test.step("Click button login", async () => {
      await page.getByRole("button", { name: "Log In" }).click();
      await expect(page.locator("//div[@id='login_error']")).toHaveText(
        "Error: The username Klein is not registered on this site. If you are unsure of your username, try your email address instead.",
      );
    });
  });

  test("@AUTH_002 - Login success", async ({ page }) => {
    await test.step("Input correct user name, password", async () => {
      await page
        .getByRole("textbox", { name: "Username or Email Address" })
        .fill("betterbytes.academy.admin");
      await page
        .getByRole("textbox", { name: "Password" })
        .fill("StrongPass@BetterBytesAcademy");
      await expect(
        page.getByRole("textbox", { name: "Username or Email Address" }),
      ).toHaveValue("betterbytes.academy.admin");
      await expect(page.getByRole("textbox", { name: "Password" })).toHaveValue(
        "StrongPass@BetterBytesAcademy",
      );
    });
    await test.step("Click button login", async () => {
      await page.getByRole("button", { name: "Log In" }).click();
      await expect(page).toHaveURL(
        "https://pw-practice-dev.playwrightvn.com/wp-admin/",
      );
      await expect(
        page.locator("//h1[contains(text(),'Dashboard')]"),
      ).toBeVisible();
    });
  });
});
