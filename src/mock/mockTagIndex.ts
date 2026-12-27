import type { ApiMock, MockResourcesResponse } from '@/mock/mockType'
import { createTagsMockResponse } from '@/mock/fake/tagFaker.ts'
import type { TagParams } from '@/global'

/**
 * @Description:
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:48:53
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-27 18:02:11
 * @FilePath: src/mock/mockTagIndex.ts
 */
export const mockTagIndex: ApiMock<MockResourcesResponse<TagParams>> = (config) => {
  console.log('%c 2 --> ApiMock config: ', 'color:#0f0;', config)
  const { kind, page } = config.params
  const perPage = 30
  const count = 31
  return [200, createTagsMockResponse({ page, perPage, count }, kind)]
}
