import { defineMock } from 'vite-plugin-mock-dev-server'
import { withApiPrefix } from './withApiPrefix'
import type { GetItemParams, Item, ItemParams, ItemsSummaryResource, Resource } from '@/global'
import {
  createItemsMockResponse,
  createPostItemResponse,
  fakeItemKind,
  fakeItemKinder,
} from './fake/itemFaker'
import type { MockResourcesResponse, ResponseParams } from './mockType'

export default defineMock([
  {
    url: withApiPrefix('/items'),
    method: 'POST',
    status: 200,
    delay: 800,
    validator: (request) => request.query.mock === 'yes',
    body({ query, body }: ResponseParams<{ mock: 'yes' }, ItemParams>): Resource<Item> {
      console.log('defineMock_______________________')
      console.log('query', query)
      console.log('body', body)
      console.log('_______________________defineMock')
      return createPostItemResponse({ /* query,  */ body })
    },
  },
  {
    url: withApiPrefix('/items'),
    method: 'GET',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.mock === 'yes',
    body({
      query,
      body,
    }: ResponseParams<GetItemParams, ItemParams>): MockResourcesResponse<
      Item,
      ItemsSummaryResource
    > {
      const page = query?.page ?? 1
      const per_page = 25
      const count = 26
      const kind = fakeItemKind()
      console.log('defineMock_______________________')
      console.log('query', query)
      console.log('kind', kind)
      console.log('page', page)
      console.log('body', body)
      console.log('_______________________defineMock')
      return createItemsMockResponse({ page, perPage: per_page, count }, kind, {}, fakeItemKinder)
    },
  },
])
