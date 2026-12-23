import type { ApiMock } from '@/mock/mockType'

/**
 * @Description: 创建标签
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:49:13
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 22:32:21
 * @FilePath: src/mock/mockTagCreate.ts
 */
export const mockTagCreate: ApiMock<Record<string, unknown>> = (config) => {
  const data = JSON.parse(config.data)
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  console.log('%c 2 --> data: ', 'color:#0f0;', data)
  return [
    202,
    {
      resource: {
        id: 2723,
        user_id: 2078,
        name: '',
        sign: '',
        kind: 'expenses',
        deleted_at: null,
        created_at: '2026-12-14T03:45:51.242Z',
        updated_at: '2026-12-14T03:45:51.242Z',
        ...data,
      },
    },
  ]
}
