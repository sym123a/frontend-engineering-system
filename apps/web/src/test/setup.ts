import "@testing-library/jest-dom/vitest";
import { beforeAll, afterEach, afterAll } from "vitest";
import { cleanup } from "@testing-library/react";
import { server } from "./mocks/server";

// 1.测试开始前启动 MSW
beforeAll(() => {
  server.listen({ onUnhandledFrame: "error" });
});

// 2.每个测试后清理 DOM 和临时 Handler
afterEach(() => {
  cleanup();
  server.resetHandlers();
});

// 全部结束后关闭 MSW
afterAll(() => {
  server.close();
});
