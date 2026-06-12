1. Relative Xpath Format

- //tagname[@attribute='value']

2. XPath:

- parent
- child
- ancestor
- descendant
- following
- preceding
- following-sibling
- preceding-sibling

//tagname/relationship::tagname[@attribute='value']

3. AND và OR operators

- AND - Tất cả điều kiện phải đúng
  //element[@condition1 and @condition2]

- OR - Một trong các điều kiện đúng
  //element[@condition1 or @condition2]

4. Lấy text bên trong element

- text() lấy text node trực tiếp của element.
- //element[text()='exact text']

5. contains(): Kiểm tra chứa chuỗi con
   - Tìm element có chứa một phần text, không cần khớp chính
     xác.

- //element[contains(@attribute, 'substring')]
- //element[contains(text(), 'substring')]
