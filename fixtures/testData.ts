/**
 * Test data tập trung 1 chỗ.
 * Khi cần đổi dữ liệu test, chỉ sửa ở đây, không phải lục tìm trong từng spec file.
 */

export const newUser = {
  name: 'Nguyen Van A',
  job: 'Automation Tester',
};

export const updatedUser = {
  name: 'Nguyen Van A - Updated',
  job: 'Senior Automation Tester',
};

export const validRegisterUser = {
  email: 'eve.holt@reqres.in', // email hợp lệ theo docs reqres.in
  password: 'pistol',
};

export const invalidRegisterUser = {
  email: 'sydney@fife', // thiếu password -> sẽ fail theo thiết kế của reqres.in
};

export const validLoginUser = {
  email: 'eve.holt@reqres.in',
  password: 'cityslicka',
};

export const invalidLoginUser = {
  email: 'peter@klaven', // thiếu password -> sẽ fail
};
