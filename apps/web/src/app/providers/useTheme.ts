import { useContext } from "react";
import { ThemeContext } from "@/app/providers/theme-context";

/**
 * 读取当前主题 Context。
 * 必须在 {@link ThemeProvider} 子树内使用，否则会抛错。
 * @returns `{ theme, setTheme }` 主题状态与切换方法
 */
export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used within a ThemeProvider");
  return value;
}
