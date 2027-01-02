/**
 * @Description: `GET /items`、`GET /me` 等共用请求查询参数
 * @Author: xmasuhai
 * @Date: 2026-12-17 20:59:26
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 16:53:13
 * @FilePath: src/mock/commonGetMockApiSearchParams.ts
 */
export const commonGetMockApiSearchParams: Record<string, string | number | boolean> =
  import.meta.env.MODE === 'mock'
    ? {
        // no_data: true,
        // scene: 'verify',
        // unauthorized: 'yes',
      }
    : {}

/**
 * isMocked 为 true 时，不添加查询参数
 */
export const genGetMockApiSearchParams = (
  mockParams: Record<string, string | number | boolean> = {},
  isMocked: boolean = false,
): Record<string, string | number | boolean> =>
  import.meta.env.MODE === 'mock' && isMocked
    ? {
        ...commonGetMockApiSearchParams,
        ...mockParams,
      }
    : {}
