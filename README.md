# Reqres API Test Framework

Framework tự động hóa test API cho [reqres.in](https://reqres.in), viết bằng **Playwright + TypeScript**.

Đây là project cá nhân dùng để luyện tập kỹ năng Automation Tester ở giai đoạn Mid-level: xây dựng framework có cấu trúc, tách biệt logic gọi API, dữ liệu test, và test case.

## Cấu trúc project

```
reqres-api-framework/
├── tests/
│   ├── users.spec.ts      # Test CRUD cho /api/users
│   └── auth.spec.ts       # Test /api/register và /api/login
├── utils/
│   └── apiHelper.ts       # Class gói các lệnh gọi API (GET/POST/PUT/PATCH/DELETE)
├── fixtures/
│   └── testData.ts        # Dữ liệu test tách riêng khỏi logic
├── .github/workflows/
│   └── playwright.yml     # CI: tự động chạy test khi push code lên GitHub
├── playwright.config.ts   # Cấu hình chung: baseURL, header, reporter...
├── package.json
├── tsconfig.json
└── .env.example
```

## Cài đặt

```bash
# 1. Cài dependencies
npm install

# 2. Copy file env mẫu
cp .env.example .env
```

### Về API Key

reqres.in yêu cầu header `x-api-key` từ giữa năm 2023. File `.env.example` đã có sẵn key demo công khai `reqres-free-v1`. Nếu key này bị giới hạn rate limit, hãy đăng ký key riêng miễn phí tại trang chủ reqres.in và điền vào file `.env`.

## Chạy test

```bash
# Chạy toàn bộ test
npm test

# Xem report dạng HTML sau khi chạy xong
npm run report

# Chạy 1 file cụ thể
npx playwright test tests/users.spec.ts

# Chạy 1 test case cụ thể theo tên
npx playwright test -g "tạo user mới thành công"
```

## Những gì project này minh họa

| Kỹ thuật | Vị trí trong code |
|---|---|
| Tách API logic khỏi test case (giống Page Object nhưng cho API) | `utils/apiHelper.ts` |
| Data-driven: dữ liệu test tách riêng | `fixtures/testData.ts` |
| Test cả luồng thành công lẫn thất bại (positive + negative case) | `tests/auth.spec.ts` |
| Kiểm tra status code, cấu trúc response, giá trị field | tất cả file `.spec.ts` |
| CI/CD: tự động chạy test khi push/PR | `.github/workflows/playwright.yml` |
| Quản lý config qua biến môi trường (không hardcode secret) | `playwright.config.ts` + `.env` |

## Hướng mở rộng tiếp theo (gợi ý tự làm thêm)

Khi đã quen với cấu trúc này, bạn có thể tự nâng cấp để CV/portfolio ấn tượng hơn:

1. **Schema validation**: dùng thư viện `zod` hoặc `ajv` để validate response schema chặt chẽ hơn thay vì check từng field bằng tay.
2. **Custom fixtures**: tạo Playwright fixture tự inject sẵn `ApiHelper` vào mỗi test, khỏi phải khai báo `beforeEach` lặp lại.
3. **Allure Report**: thay/thêm reporter để có report đẹp hơn, phù hợp trình bày trong phỏng vấn.
4. **Kết hợp UI + API test**: dùng response từ API (ví dụ token đăng nhập) để setup nhanh cho UI test — đây là kỹ thuật rất hay được hỏi ở phỏng vấn Senior.
5. **Test data factory**: sinh dữ liệu ngẫu nhiên bằng `@faker-js/faker` thay vì hardcode.
6. **Đưa lên GitHub**: đừng quên set secret `REQRES_API_KEY` trong repo Settings > Secrets để CI chạy được.

## Ghi chú học tập

Đây là API demo/test (reqres.in không lưu dữ liệu thật — response là giả lập), nên một số hành vi có thể khác API thật:
- POST/PUT/PATCH luôn trả về thành công với dữ liệu bạn gửi lên, không thực sự lưu vào database.
- DELETE luôn trả 204 dù id có tồn tại hay không.

Khi áp dụng vào dự án thật, hãy kiểm tra kỹ tài liệu API thật của dự án đó vì hành vi có thể khác.
