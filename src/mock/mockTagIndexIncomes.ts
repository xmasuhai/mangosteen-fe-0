import type { ApiMock } from '@/mock/mockType'
import type { PickedTag } from '@/global'
import { createFakeTags } from '@/mock/fake/tagFaker.ts'

/**
 * @Description: 查询收入标签
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 15:58:13
 * @FilePath: src/mock/mockTagIndexIncomes.ts
 */
export const mockTagIndexIncomes: ApiMock<{ resources: PickedTag[]; mock: boolean }> = (config) => {
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  return [
    200,
    {
      mock: true,
      resources: createFakeTags({ n: 51, kind: config?.params?.kind }),
    },
  ]
}
