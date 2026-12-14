import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e", // 测试目录
  timeout: 30_000, // 设置每个测试用例的最长运行时间，单位为毫秒。30s
  retries: 0, // 败后的重试次数
  // 报告输出方式。list: 列表模式，html: HTML 模式。never: 不自动在浏览器打开报告。
  reporter: [["list"], ["html", { open: "never" }]],
  // use 中配置会应用于所有“测试和浏览器项目”
  use: {
    baseURL: "http://127.0.0.1:4173", // 基础地址
    trace: "retain-on-failure", //  跟踪。测试通过时删除trace(跟踪)。
    screenshot: "only-on-failure", // 截图。测试失败时保留截图。
  },
  // 启动的本地 Web 服务
  webServer: {
    command: "pnpm dev:e2e", // playwright 运行前会执行该命令
    url: "http://127.0.0.1:4173",
    timeout: 120_000, // 120s
  },
  // 用于定义需要在哪些浏览器或设备环境中运行测试。
  projects: [
    {
      name: "chromium", // 浏览器项目的名称
      use: { ...devices["Desktop Chrome"] }, // 当前项目专属的浏览器配置。
    },
  ],
});


