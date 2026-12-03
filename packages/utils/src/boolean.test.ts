import { describe, expect, it } from "vitest";
import { readBoolean } from "./boolean.js";

/** 一个工具函数对应一个 describe */
describe("readBoolean", () => {
  // 描述一个具体行为
  it("returns true for 'true'", () => {
    // 断言实际结果是否符合预期
    expect(readBoolean("true")).toBe(true);
  });

  it("returns false for 'false'", () => {
    expect(readBoolean("false")).toBe(false);
  });
});
