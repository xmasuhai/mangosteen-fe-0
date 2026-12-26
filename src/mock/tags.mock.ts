import { defineMock, type MockRequest } from 'vite-plugin-mock-dev-server'
import { withApiPrefix } from '@/mock/withApiPrefix.ts'
import type { Resources, TagParams, TabKind } from '@/global'
import type { MockResourceResponse, ResponseParams } from '@/mock/mockType'
import { createFakeTag, createItemsMockResponse } from '@/mock/fake/tagFaker.ts'

/**
 * @Description: 标签mock
 * @Description: 注意：mock文件名必须以.mock.ts结尾
 * @Description: 打印结果在终端控制台
 * @Author: xmasuhai
 * @Date: 2026-12-20 15:00:59
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-26 15:40:48
 * @FilePath: src/mock/tags.mock.ts
 */
export default defineMock([
  {
    url: withApiPrefix('/tags'),
    method: 'GET',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.kind === 'expenses',
    body({ query }: ResponseParams): Resources<TagParams> {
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
    body({ query }: ResponseParams): Resources<TagParams> {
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
  {
    url: withApiPrefix('/tags'),
    method: 'POST',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.mock === 'yes',
    body({ query }: ResponseParams): MockResourceResponse<TagParams> {
      return {
        mock: true,
        resource: createFakeTag(query?.kind as TabKind),
      }
    },
  },
  {
    url: withApiPrefix('/tags/:id'),
    method: 'GET',
    status: 200,
    delay: 1800,
    validator: (request) => ['incomes', 'expenses'].includes(request.query.kind),
    body(request: MockRequest): MockResourceResponse<TagParams> {
      const { query } = request
      const kind = (query?.kind ?? 'expenses') as TabKind
      const id = request?.params?.id
      console.log('/tags/:id_______________________')
      console.log('%c 3 -- id: ', 'color:#ff0;', id)
      console.log('_______________________/tags/:id')
      return {
        mock: true,
        resource: createFakeTag(kind, { id }),
      }
    },
  },
])
