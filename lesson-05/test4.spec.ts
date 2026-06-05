import { test } from "@playwright/test";

test("bai 2", async ({ page }) => {
  async function addNote(title: string, note: string) {
    await page.getByPlaceholder("Enter note title").fill(title);
    await page.getByPlaceholder("Enter note content").fill(note);
    await page.getByRole("button", { name: "Add Note" }).click();
  }
  await test.step("Di toi trang chu", async () => {
    await page.goto("https://material.playwrightvn.com/");
  });
  await test.step("Click vao personal note", async () => {
    await page
      .getByRole("link", {
        name: "Bài học 4: Personal notes",
      })
      .click();
  });
  await test.step("Them moi 10 note", async () => {
    await addNote(
      "click",
      "Hàm click dùng để thực hiện click vào các phần tử trên trang web",
    );
    await addNote(
      "fill",
      "Hàm fill dùng để điền văn bản vào các trường input hoặc textarea trên trang web",
    );
    await addNote(
      "type",
      "Hàm type dùng để nhập từng ký tự một vào phần tử, mô phỏng hành vi gõ phím thực tế của người dùng",
    );
    await addNote(
      "hover",
      "Hàm hover dùng để di chuyển con trỏ chuột đến vị trí của phần tử, kích hoạt các hiệu ứng hover",
    );
    await addNote(
      "check",
      "Hàm check dùng để đánh dấu checkbox hoặc radio button, đảm bảo phần tử ở trạng thái checked",
    );
    await addNote(
      "uncheck",
      "Hàm uncheck dùng để bỏ đánh dấu checkbox, đảm bảo phần tử ở trạng thái unchecked",
    );
    await addNote(
      "selectOption",
      "Hàm selectOption dùng để chọn một hoặc nhiều option trong thẻ select dropdown",
    );
    await addNote(
      "press",
      "Hàm press dùng để mô phỏng việc nhấn phím bàn phím như Enter, Tab,Escape hoặc các phím khác",
    );
    await addNote(
      "dblclick",
      "Hàm dblclick dùng để thực hiện double click (nhấp đúp chuột) vào phần tử trên trang web",
    );
    await addNote(
      "dragAndDrop",
      "Hàm dragAndDrop dùng để kéo một phần tử từ vị trí nguồn và thả vào vị trí đích trên trang web",
    );
  });

  await test.step("search", async () => {
    await page.getByPlaceholder("Search notes...").fill("một hoặc nhiều");
  });
});
