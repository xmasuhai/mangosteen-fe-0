export type WhitelistType = 'exact' | 'startWith'

/**
 * @Description: 路由白名单
 * @Author: xmasuhai
 * @Date: 2026-12-24 17:36:02
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-24 17:36:50
 * @FilePath: src/router/whiteListHash.ts
 */
export const whiteListHash: Record<string, WhitelistType> = {
  '/': 'exact',
  '/start': 'exact',
  '/sign_in': 'startWith',
  '/welcome': 'startWith',
} as const
