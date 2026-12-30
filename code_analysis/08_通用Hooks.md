# 通用 Hooks 模块 实现分析文档

> 生成日期：2026-12-29
> 代码版本：v0.0.2（Git commit `5ed36cd69b01951be13232b0c3005457327089fe`，分支 `master`）

## 一、职责与功能定位

本模块收集可复用的组合式函数（Composables），将通用交互/状态逻辑从组件中抽出：

1. 基础状态（boolean、元素引用、滚动位置）。
2. 交互手势（滑动、长按）。
3. 路由辅助（回退、return_to、kind 转文本）。
4. 事件订阅（生命周期绑定）。

关键文件（`src/hooks/`）：

| 文件 | 职责 |
| --- | --- |
| `useBoolean.ts` | 布尔状态及开关 |
| `useEventWithCompLifeCycle.ts` | 生命周期内订阅事件 |
| `useItemRefs.ts` | 列表元素 ref 数组管理 |
| `useKeepScrollPosition.ts` | 切换时保持滚动位置 |
| `useLongPress.ts` | 长按手势 |
| `useReturnToQueryStr.ts` | 生成 return_to 查询串 |
| `useSafeBack.ts` | 安全回退 |
| `useSwipe.ts` | 滑动方向/距离检测 |
| `useTagKindQueryToTextProps.ts` | kind 查询参数转文本 |

## 二、核心实现逻辑与关键代码结构

### 1. `useBoolean`

```ts
export const useBoolean = (initialValue = false) => {
  const boolRef = ref(initialValue)
  return { boolRef, setTrue: () => boolRef.value = true, setFalse: ..., toggle: ... }
}
```

`BarButton` 用它实现 `autoSelfDisabled`（点击后自禁用 1s 防重复提交）。

### 2. `useSwipe`

监听 `touchstart/touchmove/touchend`（通过 `AbortController` 的 `signal` 管理事件），计算 `start`/`end` 点，派生 `distance` 与 `direction`（`|x|>|y|` 判定左右，否则上下）。`MainSwiper` 用它实现欢迎页左右滑切换。

### 3. `useLongPress`

`onTouchStart` 用 `setTimeout(delay=500ms)` 触发 `handler`；`onTouchMove` 通过 `elementFromPoint` 判断手指是否移出目标，移出则取消；`onTouchEnd` 清理定时器并注册 `contextmenu` 阻止与 `userSelect` 禁用，防止长按弹出系统菜单/选中。

### 4. `useItemRefs`

```ts
const itemRefs = shallowRef<(EL | null)[]>([])
onBeforeUpdate(() => { itemRefs.value = [] })
const updateItemRefs = (index) => (el) => { itemRefs.value[index] = el as EL | null }
```

配合 `ref={updateItemRefs(index)}` 收集列表元素，支持 `itemRefs.value[index]?.scrollIntoView()`（emoji 列表定位选中项）。使用 `shallowRef` 避免 DOM 元素被深层响应式代理。

### 5. `useKeepScrollPosition`

用 `useScroll`（@vueuse/core）+ `Map<tabId, number>` 记忆每个 Tab 的 `scrollTop`，在 `selectedTabIdRef` 变化时保存旧值、`nextTick` 恢复新值，配合 `SwitchTabs` 实现切换不丢滚动位置。

### 6. `useSafeBack`

```ts
const canGoBack = () => Boolean(window.history.state?.back)
const safeBack = (fallback = '/') => canGoBack() ? router.back() : router.replace(fallback)
```

避免「直接进入页面时按返回」落到站外/空白，无历史则 replace 到兜底页。

### 7. `useReturnToQueryStr`

将当前 `route.fullPath` 编码为 `return_to=<encoded>`，返回 `return_to_path`、`return_to_path_without_key`、`routeGuardPathWithReturnTo`，供守卫/登录页回跳使用。

### 8. `useTagKindQueryToTextProps`

`route.query.kind`（`expenses`/`incomes`）转中文「支出/收入」，用于 `/tags` 子路由 props 传递标题；非法时 `emit` 触发 `query-kind-guard` 提示。

## 三、模块间依赖与交互关系

- 依赖 `@vueuse/core`（`useScroll`、`useEventBus`）、`vue-router`。
- `useEventWithCompLifeCycle` 被「事件总线」模块的 `useGlobalEvents` 使用。
- `useReturnToQueryStr` 被路由守卫 `guardAuthRoutes` 使用。
- `useTagKindQueryToTextProps` 被 `routes.ts` 与标签视图使用。
- `useItemRefs` 被 emoji 选择器使用；`useSwipe` 被欢迎页使用；`useKeepScrollPosition` 被 `SwitchTabs` 使用。

## 四、输入输出与数据流

- 输入：元素 ref、事件、路由对象、配置项。
- 输出：响应式状态（`boolRef`、`direction`、`itemRefs`、`yRef`）与动作函数（`safeBack`、`onTouchStart` 等）。
- 数据流：DOM 事件 → hook 内部 ref 更新 → 组件响应式重渲染。

## 五、关键算法与设计模式

- **组合式函数（Composable）**：将可复用逻辑封装为 `useXxx`，符合 Vue 3 组合式 API 惯例。
- **回调参数化**：`useSwipe`/`useLongPress` 通过 `eventOptions`/`options` 注入 before/after 钩子，灵活扩展。
- **指令式 DOM 定位**：`useItemRefs` + `scrollIntoView` 实现列表选中项定位。
- **历史状态探测**：`useSafeBack` 通过 `history.state.back` 判断站内可回退性。

## 六、边界情况与注意事项

- `useSwipe` 依赖 `e.touches[0]`，多点触控时只取第一个触点；未做 `touchcancel` 处理，滑动被系统中断时状态可能残留。
- `useLongPress` 中 `timerRef` 类型为 `Ref<number | undefined>`，`clearTimeout(undefined)` 安全，但 `setTimeout` 返回类型在 Node 环境为 `NodeJS.Timeout`，浏览器为 number，跨环境需留意。
- `useKeepScrollPosition` 开头 `if (!selectedTabIdRef?.value) throw`，若初始 Tab id 为 `0` 或空字符串会误抛，需注意 falsy 值。
- `useItemRefs` 在 `onBeforeUpdate` 清空数组，若列表项数量动态变化，`index` 与元素可能错位。

## 七、可维护性与改进建议

- `useSwipe` 建议补 `touchcancel`/`pointercancel` 处理，增强健壮性。
- `useLongPress` 的定时器返回类型建议用 `ReturnType<typeof setTimeout>` 统一。
- `useKeepScrollPosition` 的抛错条件建议改为「类型校验 + 默认值」，避免 falsy 误判。
- 建议为手势类 hook 补充单元测试（Vitest 已配置），覆盖方向计算、长按取消等分支。
