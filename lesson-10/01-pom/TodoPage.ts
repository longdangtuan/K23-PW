import { Locator, Page } from "@playwright/test";
import { MaterialBasePage } from "./MaterialBasePage";

export class TodoPage extends MaterialBasePage {
  enterTaskTextbox: Locator;
  addTaskButton: Locator;

  constructor(page: Page) {
    super(page);
    this.enterTaskTextbox = this.page.getByPlaceholder("Enter a new task");
    this.addTaskButton = this.page.getByText("Add Task");
  }

  dynamicDeleteTask(taskNumber: string): Locator {
    return this.page.locator(`//button[@id='todo-${taskNumber}--delete']`);
  }
}
