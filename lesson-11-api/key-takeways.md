# Các thành phần của APi:

1. Endpoint(URL): Địa chỉ để truy cập tài nguyên
2. HTTP method: Phương thức thao tác

- GET
- POST
- PUT
- PATCH

3. Request: Yêu cầu gửi đi

- Header
- Param
- Body

4. Response: Phản hồi trả về

- Status code
- Header
- Body

# Gọi API:

1. Gọi qua Playwright:

- test('API test cơ bản - response text', async ({
  request }) => {
  const URL =
  'https://material.playwrightvn.com/api/todo-app/v1/t
  odos.php';
  const response = await request.get(URL);
  const responseText = await response.text();
  console.log(responseText);
  });
