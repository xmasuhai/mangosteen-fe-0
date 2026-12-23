import { defineMock } from 'vite-plugin-mock-dev-server'
import { withApiPrefix } from '@/mock/withApiPrefix.ts'
import type { Resources, PickedTag, TabKind } from '@/global'
import type { ResponseParams } from '@/mock/mockType'
import { createItemsMockResponse } from '@/mock/fake/tagFaker.ts'

/**
 * @Description: 标签mock
 * @Description: 注意：mock文件名必须以.mock.ts结尾
 * @Author: xmasuhai
 * @Date: 2026-12-20 15:00:59
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 20:40:03
 * @FilePath: src/mock/tags.mock.ts
 */
export default defineMock([
  {
    url: withApiPrefix('/tags'),
    method: 'GET',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.kind === 'expenses',
    body({ query }: ResponseParams): Resources<PickedTag> {
      return createItemsMockResponse(
        {
          page: Number.parseInt(query?.page ?? '1', 10) || 1,
          perPage: 30,
          count: 31,
        },
        query?.kind as TabKind,
      )
    },
  },
  {
    url: withApiPrefix('/tags'),
    method: 'GET',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.kind === 'incomes',
    body({ query }: ResponseParams): Resources<PickedTag> {
      return createItemsMockResponse(
        {
          page: Number.parseInt(query?.page ?? '1', 10) || 1,
          perPage: 30,
          count: 56,
        },
        query?.kind as TabKind,
      )
    },
  },
])
