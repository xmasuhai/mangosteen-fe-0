import type { ApiMock } from '@/mock/mockType'

/**
 * @Description: 创建账单 mock 接口
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:33
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 22:31:59
 * @FilePath: src/mock/mockItemCreate.ts
 */
export const mockItemCreate: ApiMock<Record<string, unknown>> = (config) => {
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  if (config.params?.error === 422) {
    return [
      422,
      {
        errors: {
          tag_ids: ["不能为空", "不属于当前用户"],
          amount: ['请填写金额'],
        },
      },
    ]
  }

  return [
    200,
    {
      resource: {
        id: 2723,
        user_id: 2078,
        amount: 9100,
        note: '一条备注',
        tags_id: [3162],
        happened_at: '2026-12-14T03:45:51.232Z',
        created_at: '2026-12-14T03:45:51.242Z',
        updated_at: '2026-12-14T03:45:51.242Z',
        kind: 'expenses',
      },
    },
  ]
}
