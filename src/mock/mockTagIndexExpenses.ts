import type { ApiMock } from '@/mock/mockType'

/**
 * @Description: 查询支出标签
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 23:43:13
 * @FilePath: src/mock/mockTagIndexExpenses.ts
 */
export const mockTagIndexExpenses: ApiMock<Record<string, unknown>> = (config) => {
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  return [
    200,
    {
      resources: [
        { id: 1, name: '恰饭', sign: '￥', kind: 'expenses' },
        { id: 1, name: '餐费', sign: '￥', kind: 'expenses' },
        { id: 2, name: '打车', sign: '￥', kind: 'expenses' },
        { id: 3, name: '聚餐', sign: '￥', kind: 'expenses' },
        { id: 4, name: '打车', sign: '￥', kind: 'expenses' },
        { id: 5, name: '聚餐', sign: '￥', kind: 'expenses' },
        { id: 6, name: '打车', sign: '￥', kind: 'expenses' },
        { id: 7, name: '聚餐', sign: '￥', kind: 'expenses' },
      ],
    },
  ]
}
