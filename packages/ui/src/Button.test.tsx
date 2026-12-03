import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Button } from "./Button";

describe("Button", () => {
  it("测试按钮组件及内容能够正确渲染", () => {
    render(<Button>这是一个按钮</Button>); // 1.渲染：把`<Button>` 渲染到 DOM 里，并挂到`document.body` 上
    expect(screen.getByRole("button", { name: "这是一个按钮" })).toBeInTheDocument(); // 2.断言：从 DOM 中获取按钮元素，并断言它在文档中
  });

  it("测试按钮的type属性是button", () => {
    // 1.渲染：把`<Button>` 渲染到 DOM 里，并挂到`document.body` 上
    render(<Button>这是一个按钮</Button>);
    // 2.断言：从 DOM 中获取按钮元素，并断言它的 type 属性是 button
    expect(screen.getByRole("button", { name: "这是一个按钮" })).toHaveAttribute("type", "button");
  });

  it("测试按钮的点击事件能够正确触发", async () => {
    // 1.创建"模拟用户"
    const user = userEvent.setup();
    // 2.创建一个新的模拟函数
    const handleClick = vi.fn();
    // 3.渲染：把`<Button>` 渲染到 DOM 里，并挂到`document.body` 上
    render(<Button onClick={handleClick}>这是一个按钮</Button>);
    // 4.模拟用户点击按钮
    await user.click(screen.getByRole("button", { name: "这是一个按钮" }));
    // 5.断言：handleClick 函数被调用了一次
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("测试按钮的禁用状态", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    // 1.渲染：把`<Button>` 渲染到 DOM 里，并挂到`document.body` 上
    render( <Button disabled onClick={handleClick}>这是一个按钮</Button>);
    // 2.从 DOM 中获取按钮元素
    const button = screen.getByRole("button", { name: "这是一个按钮" });
    // 3.断言按钮被禁用
    expect(button).toBeDisabled();
    await user.click(button);
    // 4.断言：handleClick 函数没有被调用
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("自定义属性", () => {
    render(<Button data-testid="my-button">Save changes</Button>);
    expect(screen.getByTestId("my-button")).toBeInTheDocument();
  });
});
