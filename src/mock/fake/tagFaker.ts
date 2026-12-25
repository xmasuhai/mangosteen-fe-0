import { customFaker } from '@/mock/fake/customFaker.ts'
import type { TagParams, TabKind, Tag } from '@/global'
import type { MockResourcesResponse } from '@/mock/mockType'

let id: number = 0

const createId = () => {
  id += 1
  return id
}

export const createFakeTag = (kind: TabKind = 'incomes', attrs?: Partial<TagParams>): Tag => ({
  id: createId(),
  name: customFaker.helpers.arrayElement([
    customFaker.food.dish(),
    customFaker.food.ingredient(),
    customFaker.food.fruit(),
    customFaker.food.vegetable(),
    customFaker.food.meat(),
    customFaker.food.spice(),
    customFaker.food.fruit(),
    customFaker.book.series(),
    customFaker.commerce.product(),
    customFaker.commerce.department(),
  ]),
  sign: customFaker.internet.emoji({ types: ['food', 'nature', 'travel', 'activity'] }),
  sign_id: createId(),
  user_id: 1,
  kind,
  created_at: customFaker.date.past(),
  updated_at: customFaker.date.recent(),
  ...attrs,
})

export const createFakeTags = ({
  n,
  kind,
  attrs,
}: {
  n: number
  kind: TabKind
  attrs?: Partial<TagParams>
}) => Array.from({ length: n }, () => createFakeTag(kind, attrs))

/**
 * @Description: 生成标签假数据
 * @Author: xmasuhai
 * @Date: 2026-12-19 23:57:34
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 23:37:59
 * @FilePath: src/mock/fake/tagFaker.ts
 */
export const createItemsMockResponse = (
  { page = 1, perPage = 10, count = 10 },
  kind: TabKind = 'expenses',
  attrs?: Partial<TagParams>,
): MockResourcesResponse<TagParams> => {
  const sentCount = (page - 1) * perPage
  const rest = count - sentCount

  return {
    mock: true,
    resources: rest > 0 ? createFakeTags({ n: Math.min(rest, perPage), kind, attrs }) : [],
    pager: {
      page,
      per_page: perPage,
      count,
    },
  }
}
