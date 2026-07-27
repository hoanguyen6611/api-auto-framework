import { test, expect } from '@playwright/test';
import { ApiHelper } from '../utils/apiHelper';
import {
  validRegisterUser,
  invalidRegisterUser,
  validLoginUser,
  invalidLoginUser,
} from '../fixtures/testData';

test.describe('Auth API - reqres.in', () => {
  let api: ApiHelper;

  test.beforeEach(async ({ request }) => {
    api = new ApiHelper(request);
  });

  test.describe('Register', () => {
    test('đăng ký thành công khi đủ email + password', async () => {
      const response = await api.register(validRegisterUser);

      expect(response.status()).toBe(200);

      const body = await response.json();
      expect(body).toHaveProperty('id');
      expect(body).toHaveProperty('token');
    });

    test('đăng ký thất bại khi thiếu password', async () => {
      const response = await api.register(invalidRegisterUser);

      expect(response.status()).toBe(400);

      const body = await response.json();
      expect(body.error).toBe('Missing password');
    });
  });

  test.describe('Login', () => {
    test('đăng nhập thành công khi đủ email + password', async () => {
      const response = await api.login(validLoginUser);

      expect(response.status()).toBe(200);

      const body = await response.json();
      expect(body).toHaveProperty('token');
      expect(body.token.length).toBeGreaterThan(0);
    });

    test('đăng nhập thất bại khi thiếu password', async () => {
      const response = await api.login(invalidLoginUser);

      expect(response.status()).toBe(400);

      const body = await response.json();
      expect(body.error).toBe('Missing password');
    });
  });
});
