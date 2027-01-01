import type {
  Item,
  ItemParams,
  ItemsSummaryByHappenedAt,
  ItemsBalanceResource,
  TabKind,
  ItemsSummaryByTagId,
} from '@/global'
import type {
  MockResourceResponse,
  MockResourcesResponse,
  MockResponse,
  MockRequestParams,
} from '../mockType'
import { customFaker } from './customFaker'
import { createFakeTag } from '@/mock/fake/tagFaker.ts'
import { DateTime } from '@/shared/dateTime.ts'

let id: number = 0

const createId = () => {
  id += 1
  return id
}

export const fakeItemKind = () => customFaker.helpers.arrayElement(['incomes', 'expenses'])

export const fakeItemKinder = () => ({
  kind: customFaker.helpers.arrayElement(['incomes', 'expenses']),
})

export const createFakeItem = (kind: TabKind = 'expenses', attrs?: Record<string, unknown>) => ({
  id: createId(),
  user_id: createId(),
  amount: Number(customFaker.commerce.price({ min: 1_00, max: 1_0000_00, dec: 0 })),
  tag_ids: [createId()],
  tags: [createFakeTag()],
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
  genAttrs,
}: {
  n: number
  kind: TabKind
  attrs?: Partial<ItemParams>
  genAttrs?: () => Partial<ItemParams>
}) => Array.from({ length: n }, () => createFakeItem(kind, { ...attrs, ...genAttrs?.() }))

export const createPostItemResponse = ({
  // query,
  body,
}: MockRequestParams<{ mock: 'yes' }, ItemParams>): MockResourceResponse<Item> => ({
  mock: true,
  resource: {
    ...createFakeItem(body?.kind ?? 'incomes'),
    ...body,
  } as Item,
})

/**
 * @Description: 生成账目假数据
 * @Author: xmasuhai
 * @Date: 2026-12-19 23:57:34
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 15:29:48
 * @FilePath: src/mock/fake/itemFaker.ts
 */
export const createItemsMockResponse = (
  { page = 1, perPage = 10, count = 10 },
  kind: TabKind = 'expenses',
  attrs?: Partial<ItemParams>,
  genAttrs?: () => Partial<ItemParams>,
): MockResourcesResponse<Item> => {
  const sentCount = (page - 1) * perPage
  const rest = count - sentCount
  return {
    mock: true,
    resources:
      rest > 0 ? createFakeItems({ n: Math.min(rest, perPage), kind, attrs, genAttrs }) : [],
    pager: {
      page,
      per_page: perPage,
      count,
    },
  }
}

export const createBalanceMockResponse = (): MockResourceResponse<null, ItemsBalanceResource> => ({
  mock: true,
  resource: null,
  summary: {
    incomes: Number(customFaker.commerce.price({ min: 1_00_00, max: 1_0000_00, dec: 0 })),
    expenses: Number(customFaker.commerce.price({ min: 1_00, max: 1_000_00, dec: 0 })),
    balance: Number(customFaker.commerce.price({ min: 1_0_00, max: 1_000_00, dec: 0 })),
  },
})

const thisYear = new Date().getFullYear().toString()
const lastYear = new DateTime().subtract(1, 'year').getRawDate().getFullYear().toString()
const thisMonth = new Date().getMonth() + 1
const lastMonth = new DateTime().subtract(1, 'month').getRawDate().getMonth() + 1
export const genFakeRefDate = (day: number | string = 1, ifThisMonth = true) => {
  let monthStr: number | string = ifThisMonth ? thisMonth : lastMonth
  if (monthStr < 10) {
    monthStr = `0${monthStr}`
  }
  const yearStr = ifThisMonth ? thisYear : lastYear
  if (Number(day) < 10) {
    day = `0${day}`
  }
  if (Number(day) > 31) {
    throw new Error('day must be less than 32')
  }
  return `${yearStr}-${monthStr}-${day}`.concat('T00:00:00.000Z')
}

export const genFakeRefMonthFirstDate = (month: number | string = 1) => {
  if (Number(month) < 10) {
    month = `0${month}`
  }
  if (Number(month) > 12) {
    throw new Error('month must be less than 12')
  }
  return new DateTime(`${thisYear}-${month}-01`)
    .add(1, 'month')
    .subtract(1, 'second')
    .getRawDate()
    .toISOString()
  //.concat('T00:00:00.000Z')
}

export const genLineChartItems = (n: number) =>
  Array.from(
    { length: n },
    (_, i) =>
      [
        genFakeRefDate(i + 1),
        Number(customFaker.commerce.price({ min: 8_00, max: 800_00, dec: 0 })),
      ] satisfies [string, number],
  )

export const genLineChartItemsSummaryMonthlyGroupByHappenedAt = (n: number, ifThisMonth = true) =>
  Array.from({ length: n }, (_, i) => ({
    happened_at: genFakeRefDate(i + 1, ifThisMonth),
    amount: Number(customFaker.commerce.price({ min: 8_00, max: 800_00, dec: 0 })),
  })) satisfies ItemsSummaryByHappenedAt['groups']

export const genLineChartItemsSummaryAnnualGroupByHappenedAt = () =>
  Array.from({ length: 12 }, (_, i) => ({
    happened_at: genFakeRefMonthFirstDate(i + 1),
    amount: Number(customFaker.commerce.price({ min: 8_00, max: 800_00, dec: 0 })),
  })) satisfies ItemsSummaryByHappenedAt['groups']

export const createItemsSummaryMonthlyGroupByHappenedAtMockResponse = (
  days = 31,
  ifThisMonth = true,
): MockResponse<ItemsSummaryByHappenedAt> => ({
  mock: true,
  groups: genLineChartItemsSummaryMonthlyGroupByHappenedAt(days, ifThisMonth),
  summary: Number(customFaker.commerce.price({ min: 1_000_00, max: 1_0000_00, dec: 0 })),
})

export const createItemsSummaryAnnualGroupByHappenedAtMockResponse =
  (): MockResponse<ItemsSummaryByHappenedAt> => ({
    mock: true,
    groups: genLineChartItemsSummaryAnnualGroupByHappenedAt(),
    summary: Number(customFaker.commerce.price({ min: 1_000_00, max: 1_0000_00, dec: 0 })),
  })

export const genLineChartItemsSummaryGroupByTagId = (n: number, kind: TabKind) =>
  Array.from({ length: n }, (_, i) => {
    const tag = createFakeTag(kind, { id: i + 1 })
    return {
      tag_id: tag.id,
      tag,
      amount: Number(customFaker.commerce.price({ min: 8_00, max: 800_00, dec: 0 })),
      percent: Number(customFaker.number.float({ min: 10, max: 25, fractionDigits: 2 })),
    }
  })

export const createItemsSummaryGroupByTagIdMockResponse = (
  n: number,
  kind: TabKind,
): MockResponse<ItemsSummaryByTagId> => ({
  mock: true,
  groups: genLineChartItemsSummaryGroupByTagId(n, kind),
  summary: Number(customFaker.commerce.price({ min: 1_000_00, max: 1_0000_00, dec: 0 })),
})
