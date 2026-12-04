import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";
// 测试不需要启动真实浏览器
// MemoryRouter 把路由历史保存在内存中，不会操作真实地址栏。
import { MemoryRouter } from "react-router";

// 接收需要测试的页面
export function renderWithProviders(ui: ReactElement) {
  // 每次调用 renderWithProviders 都创建新的 QueryClient，避免缓存数据污染其他测试。
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false, // TanStack Query 默认会对失败请求进行自动重试，关闭重试可以让错误场景快速、稳定地进入 error 状态。
      },
    },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      {/* `MemoryRouter` 则让页面可以正常读取查询参数和渲染场景链接。 */}
      <MemoryRouter initialEntries={["/users"]}>{ui}</MemoryRouter>
    </QueryClientProvider>,
  );
}
