import { Locator, Page } from "@playwright/test";
import { MaterialBasePage } from "./MaterialBasePage";

export class RegisterPage extends MaterialBasePage {
  xpathUsername: string;
  xpathEmail: string;
  xpathGenderMale: string;
  xpathGenderFemale: string;
  registerButton: Locator;
  table: Locator;
  columns: Locator;
  rows: Locator;

  constructor(page: Page) {
    super(page);
    this.xpathUsername = "//input[@id='username']";
    this.xpathEmail = "//input[@id='email']";
    this.xpathGenderMale = "//input[@value='male']";
    this.xpathGenderFemale = "//input[@value='female']";
    this.registerButton = this.page.getByRole("button", { name: "Register" });
    this.table = this.page.locator("table#userTable");
    this.columns = this.table.locator("thead tr th");
    this.rows = this.table.locator("tbody tr");
  }

  async fillUsername(username: string) {
    await this.page.locator(this.xpathUsername).fill(username);
  }

  async fillEmail(email: string) {
    await this.page.locator(this.xpathEmail).fill(email);
  }

  async checkGender(gender: string) {
    if (gender.toLowerCase() === "male") {
      await this.page.locator(this.xpathGenderMale).check();
    } else if (gender.toLowerCase() === "female") {
      await this.page.locator(this.xpathGenderFemale).check();
    } else {
      console.log("Cannot find gender");
    }
  }

  async clickOnRegisterButton() {
    await this.registerButton.click();
  }

  getRow(rowIndex: number) {
    return this.rows.nth(rowIndex);
  }

  getCellContent(rowIndex: number, columnIndex: number) {
    return this.getRow(rowIndex).locator("td").nth(columnIndex);
  }
}
