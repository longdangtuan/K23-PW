import { expect, test } from "@playwright/test";

test("Create user successfully", async ({ request }) => {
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
  const adminToken = loginAdminResponseBody.data.token;
  console.log(adminToken);

  const createUser = await request.post(`${baseURL}/users.php`, {
    headers: {
      Authorization: `Bearer ${adminToken}`,
    },
    data: {
      name: "New User",
      email: "newuseraddd21113111111111@example.com",
      password: "password",
      facebook: "https://facebook.com/newuser",
      avatar: "https://i.pravatar.cc/150?img=20",
      hobbies: "Reading, Coding",
      role: "user",
    },
  });
  const createUserResponseBody = await createUser.json();
  expect(createUser.status()).toBe(201);
  expect(createUserResponseBody).toBeTruthy();

  const getUser = await request.get(`${baseURL}/users.php`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  expect(getUser.status()).toBe(200);
  const getUserResponseBody = await getUser.json();

  expect(createUserResponseBody.user.id).toEqual(
    getUserResponseBody.users[0].id,
  );

  const deletedUser = await request.delete(`${baseURL}/users.php`, {
    headers: {
      Authorization: `Bearer ${adminToken}`,
    },
    data: {
      id: getUserResponseBody.users[0].id,
    },
  });

  expect(deletedUser.status()).toBe(200);
});
