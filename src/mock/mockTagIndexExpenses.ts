import type { ApiMock } from '@/mock/mockType'
import type { PickedTag } from '@/global'
import { tagFaker } from '@/mock/fake/tagFaker.ts'

/**
 * @Description: 查询支出标签
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 13:47:30
 * @FilePath: src/mock/mockTagIndexExpenses.ts
 */
export const mockTagIndexExpenses: ApiMock<{ resources: PickedTag[]; mock: boolean }> = (
  config,
) => {
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  return [
    200,
    {
      mock: true,
      resources: tagFaker({ n: 21, kind: config?.params?.kind }),
    },
  ]
}
