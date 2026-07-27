import { test, expect } from '@playwright/test';
import { ApiHelper } from '../utils/apiHelper';
import { newUser, updatedUser } from '../fixtures/testData';

test.describe('Users API - reqres.in', () => {
  let api: ApiHelper;

  // Chạy trước MỖI test case trong file này
  test.beforeEach(async ({ request }) => {
    api = new ApiHelper(request);
  });

  test('GET /users - lấy danh sách user theo trang', async () => {
    const response = await api.getUsers(2);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.page).toBe(2);
    expect(body.data.length).toBeGreaterThan(0);
    // Kiểm tra cấu trúc object đầu tiên có đủ field cần thiết
    expect(body.data[0]).toHaveProperty('id');
    expect(body.data[0]).toHaveProperty('email');
  });

  test('GET /users/:id - lấy user tồn tại (id=2)', async () => {
    const response = await api.getUserById(2);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.data.id).toBe(2);
    expect(body.data).toHaveProperty('first_name');
  });

  test('GET /users/:id - user KHÔNG tồn tại trả về 404', async () => {
    const response = await api.getUserById(9999);

    expect(response.status()).toBe(404);
  });

  test('POST /users - tạo user mới thành công', async () => {
    const response = await api.createUser(newUser);

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.name).toBe(newUser.name);
    expect(body.job).toBe(newUser.job);
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('createdAt');
  });

  test('PUT /users/:id - cập nhật toàn bộ thông tin user', async () => {
    const response = await api.updateUserPut(2, updatedUser);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.name).toBe(updatedUser.name);
    expect(body.job).toBe(updatedUser.job);
    expect(body).toHaveProperty('updatedAt');
  });

  test('PATCH /users/:id - cập nhật một phần thông tin user', async () => {
    const response = await api.updateUserPatch(2, { job: 'QA Lead' });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.job).toBe('QA Lead');
  });

  test('DELETE /users/:id - xoá user thành công (204 No Content)', async () => {
    const response = await api.deleteUser(2);

    expect(response.status()).toBe(204);
  });
});
