/**
 * @Description: `GET /items`、`GET /me` 等共用请求查询参数
 * @Author: xmasuhai
 * @Date: 2026-12-17 20:59:26
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 21:43:21
 * @FilePath: src/mock/commonGetMockApiSearchParams.ts
 */
export const commonGetMockApiSearchParams: Record<string, unknown> =
  import.meta.env.MODE === 'mock'
    ? {
        // no_data: true,
        // scene: 'verify',
        // unauthorized: true,
      }
    : {}

export const genGetMockApiSearchParams = (mockParams: Record<string, unknown>) =>
  import.meta.env.MODE === 'mock'
    ? {
        ...mockParams,
        // no_data: true,
        // scene: 'verify',
        // unauthorized: true,
      }
    : {}
