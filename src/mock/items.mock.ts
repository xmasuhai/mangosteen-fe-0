import { defineMock } from 'vite-plugin-mock-dev-server'
import { withApiPrefix } from './withApiPrefix'
import type { GetItemParams, Item, ItemParams, ItemsSummaryResource, Resource } from '@/global'
import {
  createBalanceMockResponse,
  createItemsMockResponse,
  createPostItemResponse,
  fakeItemKind,
  fakeItemKinder,
} from './fake/itemFaker'
import type { MockResourceResponse, MockResourcesResponse, ResponseParams } from './mockType'

export default defineMock([
  {
    url: withApiPrefix('/items'),
    method: 'POST',
    status: 200,
    delay: 800,
    validator: (request) => request.query.mock === 'yes',
    body({ query, body }: ResponseParams<{ mock: 'yes' }, ItemParams>): Resource<Item> {
      console.log('defineMock POST /items_______________________')
      console.log('query', query)
      console.log('body', body)
      console.log('_______________________defineMock POST /items')
      return createPostItemResponse({ /* query,  */ body })
    },
  },
  {
    url: withApiPrefix('/items'),
    method: 'GET',
    status: 200,
    delay: 1800,
    validator: (request) => request.query.mock === 'yes',
    body({ query, body }: ResponseParams<GetItemParams, ItemParams>): MockResourcesResponse<Item> {
      const page = query?.page ?? 1
      const per_page = 25
      const count = 26
      const kind = fakeItemKind()
      console.log('defineMock GET /items_______________________')
      console.log('query', query)
      console.log('kind', kind)
      console.log('page', page)
      console.log('body', body)
      console.log('_______________________defineMock GET /items')
      return createItemsMockResponse({ page, perPage: per_page, count }, kind, {}, fakeItemKinder)
    },
  },
  {
    url: withApiPrefix('/items/balance'),
    method: 'GET',
    status: 200,
    delay: 800,
    validator: (request) => request.query.mock === 'yes',
    body({
      query,
      body,
    }: ResponseParams<
      Pick<GetItemParams, 'happened_before' | 'happened_after'>
    >): MockResourceResponse<null, ItemsSummaryResource> {
      const balance = createBalanceMockResponse()
      console.log('defineMock GET /items/balance_______________________')
      console.log('query', query)
      console.log('body', body)
      console.log('_______________________defineMock GET /items/balance')
      return balance
    },
  },
])
