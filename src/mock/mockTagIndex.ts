import type { ApiMock, MockResourcesResponse } from '@/mock/mockType'
import { createItemsMockResponse } from '@/mock/fake/tagFaker.ts'
import type { TagParams } from '@/global'

/**
 * @Description:
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:48:53
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-21 11:36:06
 * @FilePath: src/mock/mockTagIndex.ts
 */
export const mockTagIndex: ApiMock<MockResourcesResponse<TagParams>> = (config) => {
  console.log('%c 2 --> ApiMock config: ', 'color:#0f0;', config)
  const { kind, page } = config.params
  const perPage = 30
  const count = 31
  return [200, createItemsMockResponse({ page, perPage, count }, kind)]
}
