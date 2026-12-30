# Mock 数据服务模块 实现分析文档

> 生成日期：2026-12-29
> 代码版本：v0.0.2（Git commit `5ed36cd69b01951be13232b0c3005457327089fe`，分支 `master`）

## 一、职责与功能定位

本模块为前后端分离开发提供本地假数据能力，使前端无需后端即可联调全部页面：

1. 在 Axios 响应拦截器中「篡改」响应，按 `_mock` 参数路由到对应 mock 函数。
2. 使用 Faker 生成逼真的账目、标签、会话等假数据。
3. 通过 `vite-plugin-mock-dev-server` 提供接口级 mock（`?mock=yes` 场景）。

关键文件：

| 文件 | 职责 |
| --- | --- |
| `src/mock/mock.ts` | 入口，按 `_mock` 参数分发 |
| `src/mock/mockSession.ts` / `mockTagIndex.ts` / `mockTagCreate.ts` / `mockTagEdit.ts` / `mockItemCreate.ts` / `mockItemIndex.ts` / `mockItemBalance.ts` / `mockItemSummary.ts` 等 | 各接口 mock 实现 |
| `src/mock/fake/customFaker.ts` | Faker 实例配置 |
| `src/mock/fake/itemFaker.ts` / `tagFaker.ts` | 账目/标签假数据工厂 |
| `src/mock/items.mock.ts` / `tags.mock.ts` | `defineMock` 接口级 mock |
| `src/mock/commonGetMockApiSearchParams.ts` | 通用 mock 查询参数 |
| `src/mock/withApiPrefix.ts` | API 前缀拼接 |
| `src/mock/mockType.d.ts` | mock 类型定义 |

## 二、核心实现逻辑与关键代码结构

### 1. 分发入口 `mock.ts`

```ts
export const mock = (response: AxiosResponse) => {
  const localhostList = JSON.parse(import.meta.env.VITE_ALLOW_MOCK_HOSTS) ?? []
  if (!localhostList.includes(location.hostname)) return false
  switch (response.config?.params?._mock) {
    case 'session': ;[response.status, response.data] = mockSession(response.config); return true
    case 'tagIndex': ...; case 'itemIndex': ...; /* 其他 case */
    default: return false
  }
}
```

- 双重闸门：`location.hostname` 必须在白名单内，且请求参数携带 `_mock` 才生效。
- 通过解构赋值 `[response.status, response.data] = mockXxx(config)` 直接覆盖响应状态与数据。

### 2. Faker 实例 `customFaker.ts`

```ts
export const customFaker = new Faker({ locale: [zh_CN, en, base] })
```

使用中文 + 英文 + base locale，生成中文食物/商品名等真实感数据。

### 3. 假数据工厂 `itemFaker.ts`

- `createFakeItem(kind, attrs)`：生成单条账目（金额单位「分」，`amount` 用 `commerce.price({ dec: 0 })` 生成整数分）。
- `createFakeItems({ n, kind, attrs, genAttrs })`：批量生成。
- `createItemsMockResponse({ page, perPage, count }, ...)`：模拟分页，`sentCount = (page-1)*perPage`，`rest = count - sentCount`，`rest > 0` 时返回 `Math.min(rest, perPage)` 条，模拟翻页后数据递减。
- `createBalanceMockResponse()`：生成收支余额 `summary`。

### 4. 接口级 mock `items.mock.ts`

使用 `defineMock` 定义 URL、方法、`delay`、`validator`（`request.query.mock === 'yes'`）与 `body` 回调。该方案由 `mockDevServerPlugin` 拦截请求（仅在 `mode === 'mock'` 时启用）。

### 5. 通用查询参数

`genGetMockApiSearchParams(mockParams, isMocked)`：当 `MODE === 'mock'` 且 `isMocked` 为真时，返回合并的 mock 参数；否则返回空对象。业务层据此决定是否附加 `_mock` 等参数。

## 三、模块间依赖与交互关系

- 被 `src/shared/request/HttpClient.ts` 的响应拦截器调用（`mock(response)`）。
- 依赖 `src/mock/fake/*`（假数据）、`@faker-js/faker`、`vite-plugin-mock-dev-server`。
- 依赖 `src/global` 中的领域类型（`Item`、`Tag`、`Resource`、`ItemsSummaryResource`）。
- 与「网络请求层」强耦合：mock 通过篡改 Axios response 实现，不改变业务调用方式。

## 四、输入输出与数据流

- 输入：请求配置（`_mock`/`?mock=yes` 参数、query、body）、`MODE` 环境变量、`VITE_ALLOW_MOCK_HOSTS`。
- 输出：篡改后的 `response.status` 与 `response.data`（符合 `Resource`/`Resources` 结构）。
- 数据流：请求发出 → 响应拦截器 `mock(response)` → 命中 `_mock` case → 调用对应 mock 函数生成假数据 → 覆盖响应 → 业务层无感知拿到假数据。

## 五、关键算法与设计模式

- **策略/分发模式**：`switch (response.config.params._mock)` 按 key 分发到不同 mock 函数，返回 `[status, data]` 元组统一契约。
- **工厂模式**：`createFakeItem`/`createFakeItems` 生成数据，`createPostItemResponse` 等生成响应结构。
- **分页模拟**：`sentCount`/`rest` 计算实现假分页递减。
- **环境隔离**：`MODE === 'mock'` + host 白名单双重开关，保证 mock 不影响生产。

## 六、边界情况与注意事项

- 金额单位是「分」，`createFakeItem` 中 `price({ dec: 0 })` 生成整数分，避免浮点误差；业务层显示时需除以 100（见 `Money` 组件）。
- `commonGetMockApiSearchParams` 中被注释的 `no_data`、`unauthorized`、`scene` 是历史调试开关，当前置空。
- `mock.ts` 与 `defineMock`（`?mock=yes`）是两套并存方案，注意区分：`_mock` 走 Axios 拦截器，`?mock=yes` 走 mock-dev-server。
- `location.hostname` 判断依赖运行环境，容器/移动端真机若 host 不在白名单则 mock 失效。

## 七、可维护性与改进建议

- 两套 mock 方案（拦截器 vs defineMock）建议统一，避免认知负担与重复维护。
- 大量 `console.log` 调试输出建议收敛到可开关的 logger。
- 建议将 `switch` 中的 case 字符串提取为常量/枚举，避免拼写错误。
- `mockType.d.ts` 中的类型可进一步泛型化，减少 `as` 断言。
