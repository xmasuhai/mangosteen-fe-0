import type { ApiMock } from '@/mock/mock.ts'
import { customFaker } from '@/mock/fake/customFaker.ts'

/**
 * @Description: mock 登录会话
 * @Author: xmasuhai
 * @Date: 2026-12-18 19:48:24
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-18 20:20:09
 * @FilePath: src/mock/mockSession.ts
 */
export const mockSession: ApiMock = (config) => {
  console.log('%c 2 --> config: ', 'color:#0f0;', config)
  return [200, { jwt: customFaker.internet.jwt() }]
}
