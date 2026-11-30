import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // 构建配置
  build: {
    // 构建为库
    lib: {
      entry: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
      formats: ["es"], // esmodule格式
      fileName: "index",
      cssFileName: "styles",
    },
    // rollup 的配置
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"], // 排除
    },
  },
});
