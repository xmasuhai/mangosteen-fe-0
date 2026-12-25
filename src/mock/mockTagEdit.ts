import type { ApiMock } from '@/mock/mockType'
import { createFakeTag } from '@/mock/fake/tagFaker.ts'

/**
 * @Description: 创建标签
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:13
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 23:39:45
 * @FilePath: src/mock/mockTagEdit.ts
 */
export const mockTagEdit: ApiMock<Record<string, unknown>> = (config) => {
  const data = JSON.parse(config.data ?? null)
  const kind = config.params?.kind ?? 'expenses'
  console.log('mockTagEdit_______________________')
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  console.log('%c 2 --> data: ', 'color:#0f0;', data)
  console.log('_______________________mockTagEdit')
  return [
    202,
    {
      resource: createFakeTag(kind, data),
    },
  ]
}
