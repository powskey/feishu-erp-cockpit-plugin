import { defineConfig } from "vite";

// 飞书仪表盘插件要求纯前端静态产物，使用相对路径
export default defineConfig({
  base: "./",
  build: {
    outDir: "dist",
  },
});
