import { expect, test } from "@playwright/test";
import { MaterialBasePage } from "../01-pom/MaterialBasePage";
import { RegisterPage } from "../01-pom/RegisterPage";

test("Register successfully", async ({ page }) => {
  await test.step("Go To Material Page", async () => {
    const materialPage = new MaterialBasePage(page);
    await materialPage.openMaterialPage();
  });
  await test.step("Go To Register Page", async () => {
    const materialPage = new MaterialBasePage(page);
    await materialPage.goToPage("Register");
  });

  await test.step("Input information", async () => {
    const registerPage = new RegisterPage(page);
    await registerPage.fillUsername("Long");
    await registerPage.fillEmail("123@mail.com");
    await registerPage.checkGender("male");
    await registerPage.clickOnRegisterButton();
    await expect(registerPage.getCellContent(0, 1)).toHaveText("Long");
    await expect(registerPage.getCellContent(0, 2)).toHaveText("123@mail.com");
  });
});
