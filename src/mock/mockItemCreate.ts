import type { ApiMock } from '@/mock/mockType'

/**
 * @Description:
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:33
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 20:04:34
 * @FilePath: src/mock/mockItemCreate.ts
 */
export const mockItemCreate: ApiMock = (config) => {
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  return [200, {}]
}
