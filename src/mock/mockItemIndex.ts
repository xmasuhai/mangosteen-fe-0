import type { ApiMock } from '@/mock/mock.ts'

/**
 * @Description:
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-18 20:39:19
 * @FilePath: src/mock/mockItemIndex.ts
 */
export const mockItemIndex: ApiMock = (config) => {
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  return [200, {}]
}
