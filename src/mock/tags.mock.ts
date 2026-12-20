import { defineMock } from 'vite-plugin-mock-dev-server'
import { withApiPrefix } from '@/mock/withApiPrefix.ts'
import type { Resources, PickedTag } from '@/global'
import type { ResponseParams } from '@/mock/mockType'
import { createItemsMockResponse } from '@/mock/fake/tagFaker.ts'

/**
 * @Description: 标签mock
 * @Description: 注意：mock文件名必须以.mock.ts结尾
 * @Author: xmasuhai
 * @Date: 2026-12-20 15:00:59
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 15:53:28
 * @FilePath: src/mock/tags.mock.ts
 */
export default defineMock([
  {
    url: withApiPrefix('/tags'),
    method: 'get',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.kind === 'expenses',
    body({ query }: ResponseParams): Resources<PickedTag> {
      return createItemsMockResponse({
        count: 16,
        perPage: 16,
        page: Number.parseInt(query.page ?? '1', 10) || 1,
      })
    },
  },
  {
    url: withApiPrefix('/tags'),
    method: 'get',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.kind === 'incomes',
    body({ query }: ResponseParams): Resources<PickedTag> {
      return createItemsMockResponse({
        count: 56,
        perPage: 56,
        page: Number.parseInt(query.page ?? '1', 10) || 1,
      })
    },
  },
])
