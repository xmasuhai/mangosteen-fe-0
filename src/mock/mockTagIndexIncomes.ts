import type { ApiMock } from '@/mock/mockType'

/**
 * @Description: 查询收入标签
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:49
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 23:52:11
 * @FilePath: src/mock/mockTagIndexIncomes.ts
 */
export const mockTagIndexIncomes: ApiMock<Record<string, unknown>> = (config) => {
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  return [
    200,
    {
      resources: [
        { id: 345, name: '恰饭', sign: '￥', kind: 'incomes' },
        { id: 4, name: '工资', sign: '￥', kind: 'incomes' },
        { id: 5, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 6, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 11, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 18, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 17, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 19, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 4, name: '工资', sign: '￥', kind: 'incomes' },
        { id: 5, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 6, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 11, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 18, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 17, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 19, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 4, name: '工资', sign: '￥', kind: 'incomes' },
        { id: 5, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 6, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 11, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 18, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 17, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 19, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 4, name: '工资', sign: '￥', kind: 'incomes' },
        { id: 5, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 6, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 11, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 18, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 17, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 19, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 4, name: '工资', sign: '￥', kind: 'incomes' },
        { id: 5, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 6, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 11, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 18, name: '滴滴', sign: '￥', kind: 'incomes' },
        { id: 17, name: '彩票', sign: '￥', kind: 'incomes' },
        { id: 19, name: '滴滴', sign: '￥', kind: 'incomes' },
      ],
    },
  ]
}
