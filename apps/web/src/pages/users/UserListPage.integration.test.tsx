import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "@/test/renderWithProviders";
import userEvent from "@testing-library/user-event";
import { server } from "@/test/mocks/server";
import {
  createUsersDelayedHandler,
  createUsersSuccessHandler,
  createUsersErrorHandler,
  createUsersRetryHandler,
} from "@/test/mocks/handlers";
import { UserListPage } from "./UserListPage";

describe("UserListPage", () => {
  it("在Loading之后会渲染用户列表中的数据", async () => {
    // 调用`createUsersDelayedHandler` 模拟服务器延迟 300ms 后返回模拟数据。
    server.use(createUsersDelayedHandler());
    // 用封装函数 renderWithProviders 渲染<UserListPage />组件
    renderWithProviders(<UserListPage />);
    // 断言：「加载用户列表中...」文案在页面上。
    expect(screen.getByText("加载用户列表中...")).toBeInTheDocument();
    // 断言：「张三」姓名在页面上。
    expect(await screen.findByText("张三")).toBeInTheDocument();
    // 断言：「zhangsan@example.com」邮箱在页面上。
    expect(screen.getByText("zhangsan@example.com")).toBeInTheDocument();
  });

  it("在API返回空数据时会渲染空状态", async () => {
    // 调用`createUsersSuccessHandler` 模拟服务器返回空数据。
    server.use(createUsersSuccessHandler([]));
    renderWithProviders(<UserListPage />);
    expect(await screen.findByText("未找到相关用户")).toBeInTheDocument();
  });

  it("在API调用失败时会渲染错误状态", async () => {
    // 调用`createUsersErrorHandler` 模拟服务器返回错误。
    server.use(createUsersErrorHandler());
    renderWithProviders(<UserListPage />);
    expect(await screen.findByText("加载用户列表失败")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "重试" })).toBeInTheDocument();
  });

  it("在重试按钮点击后会重新获取用户列表数据", async () => {
    // 初始化用户事件模拟器
    const user = userEvent.setup();
    // 调用`createUsersRetryHandler` 模拟服务器返回错误。
    server.use(createUsersRetryHandler());
    renderWithProviders(<UserListPage />);
    // 断言：「加载用户列表失败」文案在页面上。
    expect(await screen.findByText("加载用户列表失败")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "重试" }));
    expect(await screen.findByText("张三")).toBeInTheDocument();
  });
});
