import { http, HttpResponse, delay } from "msw";
import { mockUsers } from "./users";
import type { User } from "@/entities/user";

// const usersUrl = "https://api.example.test/users";
const usersUrl = `${import.meta.env.VITE_API_BASE_URL.replace(/\/$/, "")}/users`;

export const handlers = [http.get(usersUrl, () => HttpResponse.json(mockUsers))];

// 模拟请求成功
export function createUsersSuccessHandler(users: User[] = mockUsers) {
  return http.get(usersUrl, () => HttpResponse.json(users));
}

// 请求出现 Error 的情况
export function createUsersErrorHandler() {
  return http.get(usersUrl, () => new HttpResponse(null, { status: 500 }));
}

// Retry 的情况，第一次请求失败，第二次请求成功
export function createUsersRetryHandler() {
  let requestCount = 0;
  return http.get(usersUrl, () => {
    requestCount += 1;
    if (requestCount === 1) {
      return new HttpResponse(null, { status: 500 });
    }
    return HttpResponse.json(mockUsers);
  });
}

/** 创建一个延迟返回用户列表的请求处理器  */
export function createUsersDelayedHandler() {
  return http.get(usersUrl, async () => {
    await delay(300);
    return HttpResponse.json(mockUsers);
  });
}
