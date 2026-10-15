import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  applyTheme,
  readStoredTheme,
  ThemeContext,
  themeStorageKey,
  type Theme,
  type ThemeContextValue,
} from "./theme-context";

/** ThemeProvider 组件入参 */
type ThemeProviderProps = {
  children: ReactNode;
};

/** 主题 Provider：负责初始化、同步 DOM / localStorage，并向子组件提供主题读写能力。 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => readStoredTheme());

  useEffect(() => {
    applyTheme(theme);
    window.localStorage.setItem(themeStorageKey, theme);
  }, [theme]);

  // 缓存 Context value，避免 theme 未变时触发无关消费者重渲染
  const value = useMemo<ThemeContextValue>(() => {
    return { theme, setTheme };
  }, [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
