import { whiteListHash } from '@/router/whiteListHash.ts'
import type { RouteLocationNormalizedGeneric } from 'vue-router'

/**
 * @Description: 放行白名单
 * @Author: xmasuhai
 * @Date: 2026-12-24 18:21:48
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-24 18:38:27
 * @FilePath: src/router/guards/guardWhitelist.ts
 */
export const guardWhitelist = (to: RouteLocationNormalizedGeneric) => [
  () => guardWhitelistCondition(to),
  () => guardWhitelistHandler(to),
]

const guardWhitelistCondition = (to: RouteLocationNormalizedGeneric) =>
  Object.keys(whiteListHash).some((whiteListKey) => {
    const value = whiteListHash[whiteListKey]
    if (value === 'exact' && to.path === whiteListKey) {
      return true
    } else if (value === 'startWith' && to.path.startsWith(whiteListKey)) {
      return true
    }
    return false
  })

const guardWhitelistHandler = (to: RouteLocationNormalizedGeneric) => {
  for (const key in whiteListHash) {
    const value = whiteListHash[key]
    if (value === 'exact' && to.path === key) {
      return true
    } else if (value === 'startWith' && to.path.startsWith(key)) {
      return true
    }
  }
  return false
}
