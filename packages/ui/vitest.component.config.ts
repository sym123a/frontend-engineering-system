import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom", // 让测试中的 React 组件可以访问 window、document 和 HTML 元素。
    setupFiles: ["./src/test/setup.ts"],
  },
});
