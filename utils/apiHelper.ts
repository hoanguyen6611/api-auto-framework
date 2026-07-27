import { APIRequestContext, APIResponse } from '@playwright/test';

/**
 * ApiHelper: gói các lệnh gọi API reqres.in lại thành các method có tên rõ nghĩa.
 * Mục đích: test file (spec) chỉ cần gọi helper.getUsers(2) thay vì tự viết request.get(...)
 * -> Giúp code test ngắn gọn, dễ đọc, dễ maintain khi API thay đổi (chỉ sửa 1 nơi).
 */
export class ApiHelper {
  constructor(private request: APIRequestContext) {}

  // ---------- USERS ----------

  async getUsers(page = 1): Promise<APIResponse> {
    return this.request.get(`/api/users?page=${page}`);
  }

  async getUserById(id: number): Promise<APIResponse> {
    return this.request.get(`/api/users/${id}`);
  }

  async createUser(data: { name: string; job: string }): Promise<APIResponse> {
    return this.request.post('/api/users', { data });
  }

  async updateUserPut(id: number, data: { name: string; job: string }): Promise<APIResponse> {
    return this.request.put(`/api/users/${id}`, { data });
  }

  async updateUserPatch(id: number, data: Partial<{ name: string; job: string }>): Promise<APIResponse> {
    return this.request.patch(`/api/users/${id}`, { data });
  }

  async deleteUser(id: number): Promise<APIResponse> {
    return this.request.delete(`/api/users/${id}`);
  }

  // ---------- AUTH ----------

  async register(data: { email: string; password?: string }): Promise<APIResponse> {
    return this.request.post('/api/register', { data });
  }

  async login(data: { email: string; password?: string }): Promise<APIResponse> {
    return this.request.post('/api/login', { data });
  }
}
