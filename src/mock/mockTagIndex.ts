import type { ApiMock } from '@/mock/mockType'

/**
 * @Description:
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:48:53
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 20:05:06
 * @FilePath: src/mock/mockTagIndex.ts
 */
export const mockTagIndex: ApiMock = (config) => {
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  return [200, {}]
}
