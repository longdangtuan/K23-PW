import { expect, test } from "@playwright/test";
import { MaterialBasePage } from "../01-pom/MaterialBasePage";
import { ProductPage } from "../01-pom/ProductPage";

test("Add Price", async ({ page }) => {
  await test.step("Go To Material Page", async () => {
    const materialPage = new MaterialBasePage(page);
    await materialPage.openMaterialPage();
  });
  await test.step("Go To Register Page", async () => {
    const materialPage = new MaterialBasePage(page);
    await materialPage.goToPage("Product");
  });

  await test.step("Input information", async () => {
    const productPage = new ProductPage(page);
    await productPage.selectProduct("1", 2);
    await productPage.selectProduct("2", 3);
    await productPage.selectProduct("3", 1);
    const quantity = await productPage.getProductQuantity("Product 1");
    const price = await productPage.getProductPrice("Product 1");
    const expectedTotal = quantity * price;

    const actualTotal = await productPage.getProductTotalPrice("Product 1");

    expect(actualTotal).toEqual(expectedTotal);
  });
});
