# frontend-engineering-system

这是一个从空目录开始搭建的前端工程管理实践项目。

本项目会逐步覆盖：

- Monorepo 工程结构
- 包管理与依赖治理
- 应用架构与公共包沉淀
- 代码规范、测试体系与 CI 质量门禁
- 自动化部署与上线后治理
- 工程模板、脚手架与团队规范

## 环境要求

- Node.js >= 26.0.0
- pnpm 11.x

本项目通过 `packageManager` 固定包管理器版本，并通过 `pnpm-workspace.yaml` 管理 Monorepo 工作区。

## 安装依赖

```bash
# corepack enable
pnpm install
```

## 常用命令

```bash
pnpm dev
pnpm build
pnpm preview
```

- `pnpm dev`：从根目录启动 `apps/web` 开发服务器。
- `pnpm build`：构建 `apps/web`。
- `pnpm preview`：本地预览 `apps/web` 构建产物。

【协作规范】：

1. ts抽包配置，每个应用都有自己的tsconfig.json文件，避免全局配置。
2. eslint抽包，每个应用都有自己的eslint配置文件，避免全局配置。
3. 统一代码风格，使用prettier格式化代码。
4. git hooks配置，确保代码提交前进行格式化和类型检查。
5. git messages规范，使用conventional commit规范。

【应用设计】
1.分层设计理论，将应用分为视图层、业务层、数据层、服务层。
2.组件化设计，将应用拆分为多个可复用的组件。
3.模块化设计，将应用拆分为多个可复用的模块。
4.服务化设计，将应用拆分为多个可复用的服务。
5.数据驱动设计，将应用的数据逻辑与视图逻辑分离。
