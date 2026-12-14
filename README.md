# 我的 Vue3 + TSX 记账项目 mangosteen-fe-0 🚀 项目启动与开发规范

> 网页预览：http://xmasuhai.github.io/mangosteen-fe-0-publish/

- 为了确保团队环境的一致性，本项目通过 `.nvmrc` 和 `.node-version` 严格指定开发用的 Node.js 版本
- 通过 **Corepack** 管理 `pnpm` 版本。请在开发前按照以下步骤配置你的本地环境。

## 🛠️ 环境准备

### 1. 检查 Node.js 版本

请确保你的本地 Node.js 版本符合项目要求：

- **要求版本**：`>=26.14.0`（`.nvmrc` 和 `.node-version` 均指定 `26.14.0`）
- **检查命令**：`node -v`

### 2. 开启官方 Corepack

请在终端执行以下命令安装并启用 `Corepack`，无需全局手动安装 `pnpm`：

```bash
npm install -g corepack@latest &&
corepack enable &&
corepack prepare pnpm@12.29.0 --activate
# 在项目路径下执行
corepack use pnpm@12.29.0
```

### 3. 包管理器 `pnpm` 后续升级

- 提示有新版本的 `pnpm@12.29.0`
- 在项目内运行以下命令

```bash
corepack use pnpm@12.29.0
```

---

## 📦 主要依赖版本

项目主依赖及版本如下（见 `package.json` `dependencies` 锁定）：

| 依赖包                | 版本   |
| --------------------- | ------ |
| vue                   | 3.5.47 |
| vue-router            | 5.7.0  |
| pinia                 | 4.1.0  |
| @vueuse/core          | 15.1.0 |
| axios                 | 1.22.0 |
| vant                  | 4.10.2 |
| echarts               | 6.1.0  |
| @js-temporal/polyfill | 0.5.1  |
| cn                    | 0.5.2  |
| vh-check              | 2.0.5  |

## 🛠️ 主要开发依赖

以下为常用开发依赖及版本（完整列表见 `package.json` `devDependencies`）：

| 依赖包                     | 版本    | 用途                   |
| -------------------------- | ------- | ---------------------- |
| vite                       | 8.4.2   | 构建工具与开发服务器   |
| vitest                     | 5.1.2   | 单元测试框架           |
| cypress                    | 16.3.0  | 端到端测试             |
| unocss                     | 66.14.0 | 原子化 CSS 引擎        |
| vue-tsc                    | 3.4.1   | Vue 类型检查           |
| eslint                     | 10.16.0 | 代码检查与格式化       |
| sass-embedded              | 1.109.0 | Sass 样式预处理器      |
| start-server-and-test      | 3.0.13  | E2E 测试服务器启动工具 |
| vite-plugin-console-banner | 0.1.5   | 控制台横幅插件         |

### 包管理器与运行时要求

- **包管理器**：`pnpm >=12.29.0`（`packageManager` 锁定为 `pnpm@12.29.0`）
- **Node.js**：`>=26.14.0`

## 📦 依赖安装与启动

配置完成后，可以直接在项目根目录下执行以下命令：

### 安装依赖

```bash
pnpm install
```

> ⚠️ **注意**：请勿使用 `npm install` 或 `yarn install`。项目中配置了拦截脚本，使用非 `pnpm` 命令将会导致安装失败。

### 本地开发

```bash
pnpm dev
pnpm dev --mode mock
pnpm dev --mode staging
```

### 代码检查

```bash
pnpm lint
```

### 自动修复代码检查问题

```bash
pnpm lint:fix
```

### 项目打包

```bash
pnpm build
```

### 预览构建产物

```bash
pnpm preview
```

### 临时部署静态页面

```bash
pnpm deploy
```

- 先将 `bin/deploy_to_github.sh` 中的 `git@github.com:xmasuhai/mangosteen-fe-0-publish.git`替换为你的仓库地址，然后在 bash 中执行：

```bash
bin/deploy_to_github.sh
#或
sh bin/deploy_to_github.sh
```

---

## 编码规范

- [项目编码规范](markdown/spec.md)

---

## 自制 vite 插件说明

- [自制 vite 插件说明](markdown/vite-plugin.md)

---

## ❓ 常见问题排查

**Q: 运行 `pnpm install` 提示 `Command not found`？**
A: 请确保你已经成功执行了 `corepack enable`。如果依然报错，请尝试重启终端。

**Q: 运行 `npm install` 报错 `请使用 pnpm 进行安装！`？**
A: 本项目已锁定包管理器，请严格使用 `pnpm install` 提交和管理依赖。

---

---

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

This project replaces its workspace TypeScript package with [typescript-native-bridge](https://github.com/johnsoncodehk/typescript-native-bridge). Command-line tools use the bridge automatically. To use it in VS Code after installing dependencies, accept the prompt to use the workspace TypeScript version. If the prompt does not appear, run **TypeScript: Select TypeScript Version** and choose **Use Workspace Version**.

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
pnpm test:unit
```

### Run End-to-End Tests with [Cypress](https://www.cypress.io/)

```sh
pnpm test:e2e:dev
```

This runs the end-to-end tests against the Vite development server.
It is much faster than the production build.

But it's still recommended to test the production build with `test:e2e` before deploying (e.g. in CI environments):

```sh
pnpm build
pnpm test:e2e
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```
