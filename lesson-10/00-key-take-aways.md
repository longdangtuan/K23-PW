# POM

- POM = Page Object Model
- POM giúp code tổ chức gọn gàng hơn, dễ bảo trì hơn
- POM gồm 2 thành phần chính:
  - Các thuộc tính (property): đại diện cho các phần tử trên trang.
  - Các phương thức (method): đại diện cho các hành động trên trang.
- Hàm tạo của POM thường có thuộc tính `page`. Ta sẽ dùng page này để tương tác với trang web.
  - Thuộc tính page này nếu đã xuất hiện trong POM cha rồi thì bạn không cần định nghĩa ở POM con nữa.
