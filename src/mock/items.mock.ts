import { defineMock } from 'vite-plugin-mock-dev-server'
import { withApiPrefix } from './withApiPrefix'
import type {
  GetItemsParams,
  GetItemsSummaryParams,
  Item,
  ItemParams,
  ItemsBalanceResource,
  ItemsSummaryByHappenedAt,
  ItemsSummaryByTagId,
  Resource,
  TabKind,
} from '@/global'
import {
  createBalanceMockResponse,
  createItemsMockResponse,
  createItemsSummaryMonthlyGroupByHappenedAtMockResponse,
  createItemsSummaryAnnualGroupByHappenedAtMockResponse,
  createPostItemResponse,
  fakeItemKind,
  fakeItemKinder,
  createItemsSummaryGroupByTagIdMockResponse,
} from './fake/itemFaker'
import type {
  MockResourceResponse,
  MockResourcesResponse,
  MockRequestParams,
  MockResponse,
} from './mockType'
import { getDaysBetweenTwoDates } from '@/shared/dateTime.ts'

export default defineMock([
  {
    url: withApiPrefix('/items'),
    method: 'POST',
    status: 200,
    delay: 800,
    validator: (request) => request.query.mock === 'yes',
    body({ query, body }: MockRequestParams<{ mock: 'yes' }, ItemParams>): Resource<Item> {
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
    body({
      query,
      body,
    }: MockRequestParams<GetItemsParams, ItemParams>): MockResourcesResponse<Item> {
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
    }: MockRequestParams<
      Pick<GetItemsParams, 'happened_before' | 'happened_after'>
    >): MockResourceResponse<null, ItemsBalanceResource> {
      const balance = createBalanceMockResponse()
      console.log('defineMock GET /items/balance_______________________')
      console.log('query', query)
      console.log('body', body)
      console.log('_______________________defineMock GET /items/balance')
      return balance
    },
  },
  // summary group_by happened_at
  {
    url: withApiPrefix('/items/summary'),
    method: 'GET',
    status: 200,
    delay: 800,
    validator: (request) =>
      request.query.mock === 'yes' && request.query.group_by === 'happened_at',
    body({
      query,
      body,
    }: MockRequestParams<GetItemsSummaryParams>): MockResponse<
      ItemsSummaryByHappenedAt | ItemsSummaryByTagId
    > {
      const startDate = query?.happened_after
      const endDate = query?.happened_before
      const days = getDaysBetweenTwoDates(startDate!, endDate!)
      const thisMonth = new Date().getMonth() + 1
      const ifThisMonth = thisMonth === Number(startDate?.split('-')[1])
      // 判断是否超过一个月，如果超过一个月则，则返回为每月月末的数据
      const ifDayWithinOneMonthData = days <= 31
      const responseData = ifDayWithinOneMonthData
        ? createItemsSummaryMonthlyGroupByHappenedAtMockResponse(days, ifThisMonth)
        : createItemsSummaryAnnualGroupByHappenedAtMockResponse()
      console.log('defineMock GET /items/summary group_by happened_at_______________________')
      console.log('%c 2 --> ifThisMonth: ', 'color:#0f0;', ifThisMonth)
      console.log('query', query)
      console.log('body', body)
      console.log('days', days)
      console.log('responseData', responseData)
      console.log('_______________________defineMock GET /items/summary group_by happened_at')
      return responseData
    },
  },
  // summary group_by tag_id
  {
    url: withApiPrefix('/items/summary'),
    method: 'GET',
    status: 200,
    delay: 800,
    validator: (request) => request.query.mock === 'yes' && request.query.group_by === 'tag_id',
    body({
      query,
      body,
    }: MockRequestParams<GetItemsSummaryParams>): MockResponse<
      ItemsSummaryByHappenedAt | ItemsSummaryByTagId
    > {
      const kind = query?.kind as TabKind
      const startDate = query?.happened_after
      const endDate = query?.happened_before
      const days = getDaysBetweenTwoDates(startDate!, endDate!)
      const thisMonth = new Date().getMonth() + 1
      const ifThisMonth = thisMonth === Number(startDate?.split('-')[1])
      // 判断是否超过一个月，如果超过一个月则，则返回为每月月末的数据
      const ifDayWithinOneMonthData = days <= 31
      const responseData = createItemsSummaryGroupByTagIdMockResponse(
        ifDayWithinOneMonthData ? 6 : 12,
        kind,
      )
      console.log('defineMock GET /items/summary group_by tag_id_______________________')
      console.log('%c 2 --> ifThisMonth: ', 'color:#0f0;', ifThisMonth)
      console.log('query', query)
      console.log('kind', kind)
      console.log('body', body)
      console.log('days', days)
      console.log('responseData', responseData)
      console.log('_______________________defineMock GET /items/summary group_by tag_id')
      return responseData
    },
  },
])
