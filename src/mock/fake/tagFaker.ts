import { customFaker } from '@/mock/fake/customFaker.ts'
import type { PickedTag, TabKind } from '@/global'

let id: number = 0

const createId = () => {
  id += 1
  return id
}

const createMockTag = (kind: TabKind = 'incomes', attrs?: Partial<PickedTag>): PickedTag => ({
  id: createId(),
  name: customFaker.food.fruit(),
  sign: customFaker.internet.emoji({ types: ['food', 'nature'] }),
  user_id: 1,
  kind,
  ...attrs,
})

/**
 * @Description: 生成标签假数据
 * @Author: xmasuhai
 * @Date: 2026-12-19 23:57:34
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 00:22:25
 * @FilePath: src/mock/fake/tagFaker.ts
 */
export const tagFaker = ({ n, kind, attrs }: { n: number; kind: TabKind; attrs?: PickedTag }) =>
  Array.from({ length: n }, () => createMockTag(kind, attrs))
