import { expect, test } from "@playwright/test";

test("Login successfully", async ({ request }) => {
  const baseURL = "https://material.playwrightvn.com/api/user-management/v1";

  const loginResponseAdmin = await request.post(`${baseURL}/login.php`, {
    data: {
      email: "admin@example.com",
      password: "password",
    },
  });
  const loginAdminResponseBody = await loginResponseAdmin.json();
  expect(loginResponseAdmin.status()).toBe(200);
  expect(loginAdminResponseBody.data.token).toBeTruthy();

  const loginResponseUser = await request.post(`${baseURL}/login.php`, {
    data: {
      email: "john@example.com",
      password: "password",
    },
  });
  const loginUserResponseBody = await loginResponseAdmin.json();
  expect(loginResponseUser.status()).toBe(200);
  expect(loginUserResponseBody.data.token).toBeTruthy();
});
