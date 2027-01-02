import { defineMock, type MockRequest } from 'vite-plugin-mock-dev-server'
import { withApiPrefix } from '@/mock/withApiPrefix.ts'
import type { Resources, TagParams, TabKind } from '@/global'
import type { MockResourceResponse, MockRequestParams } from '@/mock/mockType'
import { createFakeTag, createTagsMockResponse } from '@/mock/fake/tagFaker.ts'

/**
 * @Description: 标签mock
 * @Description: 注意：mock文件名必须以.mock.ts结尾
 * @Description: 打印结果在终端控制台，不能使用 BOM
 * @Author: xmasuhai
 * @Date: 2026-12-20 15:00:59
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 16:52:15
 * @FilePath: src/mock/tags.mock.ts
 */
export default defineMock([
  {
    url: withApiPrefix('/tags'),
    method: 'GET',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.kind === 'expenses',
    body({ query }: MockRequestParams): Resources<TagParams> {
      return createTagsMockResponse(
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
    status: 401,
    delay: 800,
    validator: (request) => request.query.unauthorized === 'yes',
    body({ query: _query, body: _body }: MockRequestParams) {
      console.log('_______________________')
      console.log('%c 2 --> _query: ', 'color:#0f0;', _query)
      console.log('%c 2 --> _body: ', 'color:#0f0;', _body)
      console.log('_______________________')
      return { reason: '未授权' }
    },
  },
  {
    url: withApiPrefix('/tags'),
    method: 'GET',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.kind === 'incomes',
    body({ query }: MockRequestParams): Resources<TagParams> {
      return createTagsMockResponse(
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
    url: withApiPrefix('/tags/:id'),
    method: 'GET',
    status: 200,
    delay: 1800,
    validator: (request) =>
      request.query.mock === 'yes' && ['incomes', 'expenses'].includes(request.query.kind),
    body(request: MockRequest): MockResourceResponse<TagParams> {
      const { query } = request
      const kind = (query?.kind ?? 'expenses') as TabKind
      const id = Number(request?.params?.id ?? 0)
      console.log('/tags/:id_______________________')
      console.log('%c 3 -- request?.params: ', 'color:#ff0;', request?.params)
      console.log('%c 3 -- id: ', 'color:#ff0;', id)
      console.log('_______________________/tags/:id')
      return {
        mock: true,
        resource: createFakeTag(kind, { id }),
      }
    },
  },
  {
    url: withApiPrefix('/tags/:id'),
    method: 'PATCH',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.mock === 'yes',
    body(request: MockRequest): MockResourceResponse<TagParams> {
      const { query, body } = request
      const kind = (query?.kind ?? 'expenses') as TabKind
      const id = Number(request?.params?.id ?? 0)
      console.log('PATCH /tags/:id_______________________')
      console.log('%c 3 -- request?.params: ', 'color:#ff0;', request?.params)
      console.log('%c 3 -- id: ', 'color:#ff0;', id)
      console.log('%c 3 -- body: ', 'color:#ff0;', body)
      console.log('_______________________PATCH /tags/:id')
      return {
        mock: true,
        resource: createFakeTag(kind, { ...body }),
      }
    },
  },
  {
    url: withApiPrefix('/tags'),
    method: 'POST',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.mock === 'yes',
    body(request: MockRequest): MockResourceResponse<TagParams> {
      const { query, body } = request
      const kind = (query?.kind ?? 'expenses') as TabKind
      console.log('POST /tags_______________________')
      console.log('%c 3 -- kind: ', 'color:#ff0;', kind)
      console.log('%c 3 -- body: ', 'color:#ff0;', body)
      console.log('_______________________POST /tags')
      return {
        mock: true,
        resource: createFakeTag(kind, { ...body }),
      }
    },
  },
  {
    url: withApiPrefix('/tags/:id'),
    method: 'DELETE',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.mock === 'yes',
    body(request: MockRequest): MockResourceResponse<{ message: string }> {
      const { query, body } = request
      const kind = (query?.kind ?? 'expenses') as TabKind
      console.log('POST /tags_______________________')
      console.log('%c 3 -- kind: ', 'color:#ff0;', kind)
      console.log('%c 3 -- body: ', 'color:#ff0;', body)
      console.log('_______________________POST /tags')
      return {
        mock: true,
        resource: { message: `已成功删除标签` },
      }
    },
  },
])
