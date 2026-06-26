import { Locator, Page } from "@playwright/test";
import { MaterialBasePage } from "./MaterialBasePage";

export class PersonalNotePage extends MaterialBasePage {
  noteTitleTextbox: Locator;
  noteContentTextbox: Locator;
  addNoteButton: Locator;

  constructor(page: Page) {
    super(page);
    this.noteTitleTextbox = this.page.getByPlaceholder("Enter note title");
    this.noteContentTextbox = this.page.getByRole("button", {
      name: "Add Note",
    });
    this.addNoteButton = this.page.getByRole("button", { name: "Add Note" });
  }

  async addNote(title: string, note: string) {
    await this.noteTitleTextbox.fill(title);
    await this.noteContentTextbox.fill(note);
    await this.addNoteButton.click();
  }

  notes = [
    {
      title: "click",
      note: "Hàm click dùng để thực hiện click vào các phần tử trên trang web",
    },
    {
      title: "fill",
      note: "Hàm fill dùng để điền văn bản vào các trường input hoặc textarea trên trang web",
    },
    {
      title: "type",
      note: "Hàm type dùng để nhập từng ký tự một vào phần tử, mô phỏng hành vi gõ phím thực tế của người dùng",
    },
    {
      title: "hover",
      note: "Hàm hover dùng để di chuyển con trỏ chuột đến vị trí của phần tử, kích hoạt các hiệu ứng hover",
    },
    {
      title: "check",
      note: "Hàm check dùng để đánh dấu checkbox hoặc radio button, đảm bảo phần tử ở trạng thái checked",
    },
    {
      title: "uncheck",
      note: "Hàm uncheck dùng để bỏ đánh dấu checkbox, đảm bảo phần tử ở trạng thái unchecked",
    },
    {
      title: "selectOption",
      note: "Hàm selectOption dùng để chọn một hoặc nhiều option trong thẻ select dropdown",
    },
    {
      title: "press",
      note: "Hàm press dùng để mô phỏng việc nhấn phím bàn phím như Enter, Tab, Escape hoặc các phím khác",
    },
    {
      title: "dblclick",
      note: "Hàm dblclick dùng để thực hiện double click (nhấp đúp chuột) vào phần tử trên trang web",
    },
    {
      title: "dragAndDrop",
      note: "Hàm dragAndDrop dùng để kéo một phần tử từ vị trí nguồn và thả vào vị trí đích trên trang web",
    },
  ];

  async addAllNoteItem(items: { title: string; note: string }[]) {
    for (const item of items) {
      await this.addNote(item.title, item.note);
    }
  }
}
