# SVG 图标方案 实现分析文档

> 生成日期：2026-12-29
> 代码版本：v0.0.2（Git commit `5ed36cd69b01951be13232b0c3005457327089fe`，分支 `master`）

## 一、职责与功能定位

本模块实现 SVG 图标精灵（sprite）方案：

1. 构建期扫描 SVG 图标目录，合并为一个 `<symbol>` 精灵。
2. SVGO 优化 SVG 产物。
3. 自动生成图标名类型声明（枚举/联合类型），供 `<SvgIcon>` 类型安全使用。
4. 运行时将精灵插入 DOM，`<use xlink:href="#icon-xxx">` 引用。

关键文件：

| 文件 | 职责 |
| --- | --- |
| `src/plugins/svgoStore.ts` | Vite 插件核心（扫描/合并/优化/生成 dts） |
| `src/components/icons/SvgIcon.tsx` | 图标组件 |
| `src/types/svg-icons.d.ts` | 自动生成的图标名类型声明 |
| `src/plugins/__tests__/svgoStore.spec.ts` | 插件单元测试 |
| `configs/genVitePlugins.ts` | 插件注册 |
| `src/assets/icons/*.svg` | 图标源文件 |

## 二、核心实现逻辑与关键代码结构

### 1. 插件入口 `svgoStore.ts`

`export const svgoStore = (options = {}): Plugin => ({...})`，内部在创建时一次性 `resolveOptions` 并构造 `writeDts`/`virtualModuleLoaders`。

关键钩子（含 `resolveId`/`load`，后续部分见文件）：

- `resolveId`：将用户代码中的 `@svgoStore` 等模块名映射为 `\0` 前缀虚拟模块 ID：

```ts
const virtualModuleResolutions = {
  '@svgoStore': '\0@svgoStore',
  'svg_bundle.ts': '\0@svgoStore',   // 兼容旧模块名
  'virtual:svgoStore': '\0virtual:svgoStore',
  'virtual:svg-icons/names': '\0virtual:svg-icons/names',
  'virtual:svg-icons/ids': '\0virtual:svg-icons/ids',
}
```

### 2. 扫描与命名

- `scanSvgIcons(inputFolder, symbolIdPattern)`：`fs.readdirSync` 读取第一层 `.svg` 文件，`symbolIdPattern.replace('[name]', name)` 生成 `id`（默认 `icon-[name]`），按名称排序。
- `toPascalCase`：将文件名转为合法枚举成员名（数字开头加 `Icon` 前缀）。

### 3. 合并与优化

- `createOptimizedSprite`：用 `svgstore` 逐图标 `sprites.add(id, content)`，再经 `optimize`（SVGO）压缩；默认插件规则含 `cleanupAttrs/removeDoctype/removeComments/removeTitle/removeDesc/removeEmptyAttrs/removeAttrs(attrs: '(data-name|data-xxx)')`。

### 4. 生成浏览器模块 `generateBrowserModule`

返回的字符串在浏览器执行：创建 `<div>` 内嵌精灵 SVG，隐藏定位（`position:absolute; width/height:0; overflow:hidden`），`insertBefore(document.body.firstChild)` 插入 body（处理 `DOMContentLoaded` 时序），并 `export` `svgIconNames/iconNames/svgIconIds/ids` 及冻结的枚举对象。

### 5. 生成类型声明 `generateDtsContent`

生成 `@svgoStore` 模块声明：`enum SvgIconEnum`、`type SvgIconName`（字面量联合）、`SvgIconNames`、`svgIconNames/svgIconIds/ids` 常量元组，并同时声明 `virtual:svgoStore`、`virtual:svg-icons/names`、`virtual:svg-icons/ids` 模块。`createDtsWriter` 缓存 `lastDtsContent`，内容未变不重复写盘。

### 6. 热更新 `watchIconDirectory`

`server.watcher.add(iconsDir)`，对 `add/unlink/change` 事件统一回调：`reloadVirtualModules` → `writeDts()` + `invalidateModule` + `ws.send full-reload`。

### 7. 组件 `SvgIcon.tsx`

```tsx
props.name: SvgIconNames  // validator 校验 name 在 svgIconNames 中
<svg aria-hidden="true"><use xlinkHref={`#icon-${props.name}`} /></svg>
```

导入并 re-export `svgIconNames/SvgIconNames/SvgIconName/SvgIconEnum`；无效 name 时 `console.error`。

## 三、模块间依赖与交互关系

- `main.ts` 通过 `import '@svgoStore'` 触发精灵注册。
- `SvgIcon` 依赖 `@svgoStore` 的类型与常量；全站组件（`GoBack`、`OverlayIcon`、`NavBar`、`Welcome*`、`BarButton` 等）依赖 `SvgIcon`。
- `configs/genVitePlugins.ts` 注册 `svgoStore()` 到 Vite 插件链。
- `src/types/svg-icons.d.ts` 由插件生成，勿手改。

## 四、输入输出与数据流

- 输入：`src/assets/icons/*.svg` + 插件 options（`inputFolder`/`symbolId`/`dts`/`svgoConfig` 等）。
- 输出：精灵 SVG（运行时插入 body）、虚拟模块导出（名称/枚举）、`svg-icons.d.ts` 声明文件。
- 数据流：SVG 源文件 → `scanSvgIcons` → `svgstore` 合并 → SVGO 优化 → `generateBrowserModule`（浏览器端）→ `<use>` 引用；同时 → `generateDtsContent` → dts 文件 → 类型检查。

## 五、关键算法与设计模式

- **虚拟模块**：`\0` 前缀约定（Vite/Rollup），`resolveId`/`load` 查表分发。
- **代码生成**：模板字符串拼装浏览器模块与 dts 文本。
- **缓存失效 + 全量刷新**：文件变化时写 dts + 失效模块图 + `full-reload`。
- **查表替代 if 分支**：`createVirtualModuleLoaders` 用对象映射 ID → loader。

## 六、边界情况与注意事项

- `scanSvgIcons` 只扫描第一层目录，子目录 SVG 不会被收录。
- `svgstore` 无类型声明，通过 `// @ts-ignore` 跳过（`env.d.ts` 中亦有 `declare module 'svgstore'`）。
- `generateBrowserModule` 用模板字符串内嵌 SVG，若 SVG 含反引号 `${}` 可能破坏模板，需 SVGO 清理（`data-name` 等被移除可缓解）。
- 热更新 `onIconChange` 用 `file.startsWith(iconsDir)` 判断，若 `iconsDir` 是相对路径可能判断不准（`path.resolve` 已转绝对）。
- `dts` 文件带 `@ts-nocheck`，类型严格性较弱。

## 七、可维护性与改进建议

- 建议支持递归扫描子目录（或明确文档说明仅一层）。
- `svgstore` 类型声明分散在插件内与 `env.d.ts`，建议统一一处。
- 可为 `svgoStore` 增加更多单测（现有 `svgoStore.spec.ts` 覆盖核心，可补充热更新/边界）。
- `generateBrowserModule` 的 SVG 内嵌可改为 `JSON.stringify` 序列化以规避模板转义风险。
