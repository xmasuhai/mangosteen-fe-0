import type { ApiMock } from '@/mock/mockType'

/**
 * @Description:
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:13
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 22:32:21
 * @FilePath: src/mock/mockTagCreate.ts
 */
export const mockTagCreate: ApiMock<Record<string, unknown>> = (config) => {
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  return [200, {}]
}
