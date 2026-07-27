import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

/**
 * Cấu hình Playwright cho API Testing với reqres.in
 * Docs: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
  ],
  use: {
    baseURL: 'https://reqres.in',
    extraHTTPHeaders: {
      // reqres.in yêu cầu API key từ giữa 2023.
      // "reqres-free-v1" là demo key công khai của họ, dùng để test.
      // Đăng ký key riêng miễn phí tại https://reqres.in để dùng ổn định hơn.
      'x-api-key': process.env.REQRES_API_KEY || 'reqres-free-v1',
    },
  },
});
