import { test, expect } from "@playwright/test";

const usersUrl = "https://api.e2e.test/users";

const users = [
  { id: "user-1", name: "张三", email: "ada@example.com", role: "admin", status: "active" },
  { id: "user-2", name: "李四", email: "grace@example.com", role: "member", status: "disabled" },
];

test("从home页面跳转到userlist页面", async ({ page }) => {
  // 1. 当访问 usersUrl 时，执行page.route参数二回调函数
  await page.route(usersUrl, async (route) => {
    // route.fulfill 返回响应设置：
    // 1. 状态码为 200
    // 2. 响应头中包含 access-control-allow-origin: *
    // 3. 响应体为 users 数组
    await route.fulfill({
      status: 200,
      headers: { "access-control-allow-origin": "*" },
      json: users,
    });
  });
  // 2. 跳转到 home 页面
  await page.goto("/");
  // 3. 断言：home 页面，标题(heading)的文字为 "frontend-engineering-system"，网页中可见。
  // heading 的 <h1> 到 <h6> 标签
  await expect(page.getByRole("heading", { name: "frontend-engineering-system" })).toBeVisible();
  // 4. 点击超链接 users 链接
  await page.getByRole("link", { name: "users" }).click();
  // 5. 断言：检查浏览器地址是否已经切换到 /users。
  await expect(page).toHaveURL(/\/users$/);
  // 6. 检查用户列表页的标题是否可见。
  await expect(page.getByRole("heading", { name: "用户" })).toBeVisible();
  // 7.  等待并检查第一个用户的姓名是否可见。
  await expect(page.getByText("张三")).toBeVisible();
  // 8.  等待并检查第一个用户的邮箱是否可见。
  await expect(page.getByText("ada@example.com")).toBeVisible();
  // 9.  等待并检查第二个用户的姓名是否可见。
  await expect(page.getByText("李四")).toBeVisible();
});
