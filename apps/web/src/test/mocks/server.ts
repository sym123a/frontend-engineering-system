import { setupServer } from "msw/node";
import { handlers } from "./handlers";

// 创建的 MSW 实例
export const server = setupServer(...handlers);
