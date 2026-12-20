import { customFaker } from '@/mock/fake/customFaker.ts'
import type { PickedTag, TabKind } from '@/global'
import type { MockResourcesResponse } from '@/mock/mockType'

let id: number = 0

const createId = () => {
  id += 1
  return id
}

const createFakeTag = (kind: TabKind = 'incomes', attrs?: Partial<PickedTag>): PickedTag => ({
  id: createId(),
  name: customFaker.helpers.arrayElement([
    customFaker.food.dish(),
    customFaker.food.fruit(),
    customFaker.book.series(),
    customFaker.commerce.department(),
  ]),
  sign: customFaker.internet.emoji({ types: ['food', 'nature', 'travel', 'activity'] }),
  sign_id: createId(),
  user_id: 1,
  kind,
  ...attrs,
})

/**
 * @Description: 生成标签假数据
 * @Author: xmasuhai
 * @Date: 2026-12-19 23:57:34
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 19:12:33
 * @FilePath: src/mock/fake/tagFaker.ts
 */
export const createFakeTags = ({
  n,
  kind,
  attrs,
}: {
  n: number
  kind: TabKind
  attrs?: Partial<PickedTag>
}) => Array.from({ length: n }, () => createFakeTag(kind, attrs))

export const createItemsMockResponse = (
  { page = 1, perPage = 10, count = 10 },
  kind: TabKind = 'expenses',
  attrs?: Partial<PickedTag>,
): MockResourcesResponse<PickedTag> => {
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
