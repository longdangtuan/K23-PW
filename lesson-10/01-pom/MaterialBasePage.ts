import { Locator, Page } from "@playwright/test";

export class MaterialBasePage {
  xpathRegisterPage: string;
  xpathProductPage: string;
  xpathTodoPage: string;

  personalNote: Locator;
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
    this.xpathRegisterPage = '//a[@href="01-xpath-register-page.html"]';
    this.xpathProductPage = '//a[@href="02-xpath-product-page.html"]';
    this.xpathTodoPage = '//a[@href="03-xpath-todo-list.html"]';
    this.personalNote = page.getByRole("link", {
      name: "Bài học 4: Personal notes",
    });
  }
  async openMaterialPage() {
    await this.page.goto("https://material.playwrightvn.com/");
  }

  async goToPage(pageName: string) {
    if (pageName.toLowerCase() == "register") {
      await this.page.locator(this.xpathRegisterPage).click();
    } else if (pageName.toLowerCase() == "product") {
      await this.page.locator(this.xpathProductPage).click();
    } else if (pageName.toLowerCase() == "todo") {
      await this.page.locator(this.xpathTodoPage).click();
    } else if (pageName.toLowerCase() == "personal note") {
      await this.personalNote.click();
    }
  }
}
