import { createContext } from "react";

/** 应用支持的主题枚举 */
export type Theme = "light" | "dark" | "brand";

/** ThemeContext 对外暴露的值 */
export type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

/** 主题在 localStorage 中的存储键 */
export const themeStorageKey = "frontend-engineering-system:theme";

/** 主题 React Context，未包裹 Provider 时值为 null */
export const ThemeContext = createContext<ThemeContextValue | null>(null);

/** 类型守卫：判断字符串是否为合法 Theme。*/
export function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark" || value === "brand";
}

/** 从 localStorage 读取已保存的主题。 */
export function readStoredTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const storedTheme = window.localStorage.getItem(themeStorageKey);
  return isTheme(storedTheme) ? storedTheme : "light";
}

/** 将主题应用到文档根节点，供 CSS 通过 `[data-theme]` 选择器生效。 */
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}
