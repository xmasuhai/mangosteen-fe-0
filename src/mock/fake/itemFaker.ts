import type { Item, ItemParams, ItemsSummary, TabKind } from '@/global'
import type { MockResourceResponse, MockResourcesResponse, ResponseParams } from '../mockType'
import { customFaker } from './customFaker'

let id: number = 0

const createId = () => {
  id += 1
  return id
}

export const createFakeItem = (kind: TabKind = 'expenses', attrs?: Record<string, unknown>) => ({
  id: createId(),
  user_id: createId(),
  amount: Number(customFaker.commerce.price({ min: 1_00, max: 1_0000_00, dec: 0 })),
  tag_ids: [createId()],
  happened_at: customFaker.date.recent(),
  created_at: customFaker.date.past(),
  updated_at: customFaker.date.recent(),
  kind,
  note: customFaker.helpers.arrayElement([
    customFaker.food.dish(),
    customFaker.food.ingredient(),
    customFaker.food.fruit(),
    customFaker.food.meat(),
    customFaker.food.spice(),
    customFaker.book.series(),
    customFaker.vehicle.bicycle(),
    customFaker.vehicle.model(),
    customFaker.vehicle.vehicle(),
    customFaker.vehicle.fuel(),
    customFaker.food.vegetable(),
    customFaker.commerce.product(),
    customFaker.commerce.department(),
  ]),
  ...attrs,
})

export const createFakeItems = ({
  n,
  kind,
  attrs,
}: {
  n: number
  kind: TabKind
  attrs?: Partial<ItemParams>
}) => Array.from({ length: n }, () => createFakeItem(kind, attrs))

export const createPostItemResponse = ({
  // query,
  body,
}: ResponseParams<{ mock: 'yes' }, ItemParams>): MockResourceResponse<Item> => ({
  mock: true,
  resource: {
    ...createFakeItem(),
    ...body,
  } as Item,
})

/**
 * @Description: 生成账目假数据
 * @Author: xmasuhai
 * @Date: 2026-12-19 23:57:34
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-27 19:44:48
 * @FilePath: src/mock/fake/itemFaker.ts
 */
export const createItemsMockResponse = (
  { page = 1, perPage = 10, count = 10 },
  kind: TabKind = 'expenses',
  attrs?: Partial<ItemParams>,
): MockResourcesResponse<Item, { summary: ItemsSummary }> => {
  const sentCount = (page - 1) * perPage
  const rest = count - sentCount
  return {
    mock: true,
    resources: rest > 0 ? createFakeItems({ n: Math.min(rest, perPage), kind, attrs }) : [],
    pager: {
      page,
      per_page: perPage,
      count,
    },
    summary: {
      income: 9900,
      expenses: 9900,
      balance: 0,
    },
  }
}
