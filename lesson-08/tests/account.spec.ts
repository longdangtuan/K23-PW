import { test, expect } from "@playwright/test";
test.beforeEach("Login", async ({ page }) => {
  await test.step("Go to Login page", async () => {
    await page.goto(
      "https://pw-practice-dev.playwrightvn.com/wp-login.php?redirect_to=https%3A%2F%2Fpw-practice-dev.playwrightvn.com%2Fwp-admin%2F&reauth=1",
    );
  });
  await test.step("Input correct user name, password", async () => {
    await page
      .getByRole("textbox", { name: "Username or Email Address" })
      .fill("betterbytes.academy.admin");
    await page
      .getByRole("textbox", { name: "Password" })
      .fill("StrongPass@BetterBytesAcademy");
  });
  await test.step("Click button login", async () => {
    await page.getByRole("button", { name: "Log In" }).click();
    await expect(page).toHaveURL(
      "https://pw-practice-dev.playwrightvn.com/wp-admin/",
    );
  });
});

test.afterEach("Delete User", async ({ page }) => {
  await test.step("Go to Login page", async () => {
    await page
      .locator(
        "//ul[@class='ab-top-secondary ab-top-menu']/li/a//span[@class='display-name']",
      )
      .hover();
    await page.getByRole("menuitem", { name: "Log Out" }).click();
    // await page.goto(
    //   "https://pw-practice-dev.playwrightvn.com/wp-login.php?redirect_to=https%3A%2F%2Fpw-practice-dev.playwrightvn.com%2Fwp-admin%2F&reauth=1",
    // );
  });
  await test.step("Input correct user name, password", async () => {
    await page
      .getByRole("textbox", { name: "Username or Email Address" })
      .fill("betterbytes.academy.admin");
    await page
      .getByRole("textbox", { name: "Password" })
      .fill("StrongPass@BetterBytesAcademy");
  });
  await test.step("Click button login", async () => {
    await page.getByRole("button", { name: "Log In" }).click();
  });
  await test.step("Delete User", async () => {
    await page.locator("//div[contains(text(),'Users')]").click();
    await page.locator("//input[@id='user-search-input']").fill("k23-Long");
    await page.getByRole("button", { name: "Search Users" }).click();
    await page.locator("//a[contains(text(),'k23-Long')]").hover();
    await page
      .locator(
        "//a[contains(text(),'k23-Long')]/parent::strong/following-sibling::div/span[@class='delete']/a",
      )
      .click();
    //await page.locator("//input[@id='delete_option1']").check();
    await page.getByRole("button", { name: "Confirm Deletion" }).click();
    await expect(
      page.locator("//p[contains(text(),'User deleted.')]"),
    ).toBeVisible();
    await page.locator("//input[@id='user-search-input']").fill("k23-Long");
    await page.getByRole("button", { name: "Search Users" }).click();
    await expect(page.locator("//a[contains(text(),'k23-Long')]")).toHaveCount(
      0,
    );
  });
});

test.describe("ACCOUNT-Account", async () => {
  test("@ACC_001 - Create account with editor permission", async ({ page }) => {
    await test.step("Go to user management page", async () => {
      await page.getByRole("link", { name: "Users", exact: true }).click();
      await expect(
        page.locator("//h1[contains(text(),'Users')]"),
      ).toBeVisible();
      await expect(
        page.locator("//h1/following-sibling::a[contains(text(),'Add User')]"),
      ).toBeVisible();
    });
    await test.step("Add new user", async () => {
      await page
        .locator("//h1/following-sibling::a[contains(text(),'Add User')]")
        .click();
      await page.locator("//input[@id='user_login']").fill("k23-Long");
      await page
        .locator("//input[@id='email']")
        .fill("longdangtuan0706@gmail.com");
      await page.locator("//input[@id='first_name']").fill("Long");

      await page
        .locator("//input[@id='pass1']")
        .fill("B&0AjkbUV!XGa$hJwoBGd*0K");
      await page.locator("//select[@id='role']").selectOption("editor");
      await page.getByRole("button", { name: "Add User" }).click();
      await expect(page.locator("//div[@id='message']")).toContainText(
        "New user created. ",
      );
    });
    await test.step("Login with newly created user", async () => {
      await page
        .locator(
          "//ul[@class='ab-top-secondary ab-top-menu']/li/a//span[@class='display-name']",
        )
        .hover();
      await page.getByRole("menuitem", { name: "Log Out" }).click();
      await page
        .getByRole("textbox", { name: "Username or Email Address" })
        .fill("k23-Long");
      await page
        .getByRole("textbox", { name: "Password" })
        .fill("B&0AjkbUV!XGa$hJwoBGd*0K");
    });
    await page.getByRole("button", { name: "Log In" }).click();
    await await expect(
      page.locator("//h1[contains(text(),'Dashboard')]"),
    ).toBeVisible();
    await expect(
      page.locator("//div[contains(text(),'Profile')]"),
    ).toBeVisible();
    await expect(page.locator("//div[contains(text(),'Posts')]")).toBeVisible();
    await expect(page.locator("//div[contains(text(),'Media')]")).toBeVisible();
    await expect(page.locator("//div[contains(text(),'Pages')]")).toBeVisible();
    await expect(
      page.locator("//div[contains(text(),'Comments ')]"),
    ).toBeVisible();
    await expect(page.locator("//div[contains(text(),'Tools')]")).toBeVisible();
    await expect(
      page.locator("//div[contains(text(),'Appearance')]"),
    ).toBeHidden();
    await expect(page.locator("//div[contains(text(),'Uses')]")).toBeHidden();
    await expect(
      page.locator("//div[contains(text(),'Plugins')]"),
    ).toBeHidden();
  });
  test("@ACC_002 - Create account with subscriber permission", async ({
    page,
  }) => {
    await test.step("Go to user management page", async () => {
      await page.getByRole("link", { name: "Users", exact: true }).click();
      await expect(
        page.locator("//h1[contains(text(),'Users')]"),
      ).toBeVisible();
      await expect(
        page.locator("//h1/following-sibling::a[contains(text(),'Add User')]"),
      ).toBeVisible();
    });
    await test.step("Add new user", async () => {
      await page
        .locator("//h1/following-sibling::a[contains(text(),'Add User')]")
        .click();
      await page.locator("//input[@id='user_login']").fill("k23-Long");
      await page
        .locator("//input[@id='email']")
        .fill("longdangtuan0706@gmail.com");
      await page.locator("//input[@id='first_name']").fill("Long");

      await page
        .locator("//input[@id='pass1']")
        .fill("B&0AjkbUV!XGa$hJwoBGd*0K");
      await page.locator("//select[@id='role']").selectOption("Subscriber");
      await page.getByRole("button", { name: "Add User" }).click();
      await expect(page.locator("//div[@id='message']")).toContainText(
        "New user created. ",
      );
    });
    await test.step("Login with newly created user", async () => {
      await page
        .locator(
          "//ul[@class='ab-top-secondary ab-top-menu']/li/a//span[@class='display-name']",
        )
        .hover();
      await page.getByRole("menuitem", { name: "Log Out" }).click();
      await page
        .getByRole("textbox", { name: "Username or Email Address" })
        .fill("k23-Long");
      await page
        .getByRole("textbox", { name: "Password" })
        .fill("B&0AjkbUV!XGa$hJwoBGd*0K");
    });
    await page.getByRole("button", { name: "Log In" }).click();
    await await expect(
      page.locator("//div[contains(text(),'Dashboard')]"),
    ).toBeVisible();
    await expect(
      page.locator("//div[contains(text(),'Profile')]"),
    ).toBeVisible();
    await expect(page.locator("//div[contains(text(),'Posts')]")).toBeHidden();
    await expect(page.locator("//div[contains(text(),'Media')]")).toBeHidden();
    await expect(page.locator("//div[contains(text(),'Pages')]")).toBeHidden();
    await expect(
      page.locator("//div[contains(text(),'Comments ')]"),
    ).toBeHidden();
    await expect(page.locator("//div[contains(text(),'Tools')]")).toBeHidden();
    await expect(
      page.locator("//div[contains(text(),'Appearance')]"),
    ).toBeHidden();
    await expect(page.locator("//div[contains(text(),'Uses')]")).toBeHidden();
    await expect(
      page.locator("//div[contains(text(),'Plugins')]"),
    ).toBeHidden();
  });
});
