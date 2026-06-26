import { Locator, Page } from "@playwright/test";
import { MaterialBasePage } from "./MaterialBasePage";

export class ProductPage extends MaterialBasePage {
  table: Locator;
  columns: Locator;
  rows: Locator;
  constructor(page: Page) {
    super(page);
    this.table = this.page.locator("//div[@class='cart']/table");
    this.columns = this.table.locator("thead tr th");
    this.rows = this.table.locator("tbody tr");
  }

  dynamicProduct(productId: string): Locator {
    return this.page.locator(`//button[@data-product-id='${productId}']`);
  }

  async selectProduct(productId: string, numberOfClick: number) {
    await this.dynamicProduct(productId).click({ clickCount: numberOfClick });
  }

  getRow(rowIndex: number) {
    return this.rows.nth(rowIndex);
  }

  getRowByProductName(productName: string) {
    return this.rows
      .filter({
        hasText: productName,
      })
      .locator("td");
  }

  async getProductQuantity(productName: string) {
    const productQuantityText = await this.getRowByProductName(productName)
      .nth(2)
      .textContent();
    const productQuantity = Number(
      (productQuantityText || "").replace(/\$/g, ""),
    );
    return productQuantity;
  }

  async getProductPrice(productName: string) {
    const productPriceText = await this.getRowByProductName(productName)
      .nth(1)
      .textContent();
    const productQuantity = Number((productPriceText || "").replace(/\$/g, ""));
    return productQuantity;
  }

  async getProductTotalPrice(productName: string) {
    const TotalPriceText = await this.getRowByProductName(productName)
      .nth(3)
      .textContent();
    const productTotalPrice = Number((TotalPriceText || "").replace(/\$/g, ""));
    return productTotalPrice;
  }

  getCellContent(rowIndex: number, columnIndex: number) {
    return this.getRow(rowIndex).locator("td").nth(columnIndex);
  }
}
