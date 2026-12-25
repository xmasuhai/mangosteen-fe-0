import type { RouteLocationNormalizedGeneric } from 'vue-router'
import type { TabKind } from '@/global'

/**
 * @Description: 路由查询参数 kind 校验
 * @Author: xmasuhai
 * @Date: 2026-12-25 18:29:10
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 19:02:02
 * @FilePath: src/router/guards/guardRouteQueryKind.ts
 */
export const guardRouteQueryKind = (to: RouteLocationNormalizedGeneric) => {
  const kind = to.query.kind?.toString() as TabKind
  const fullPath = decodeURIComponent(to.query?.return_to!.toString())
  const { searchParams } = new URL(`${window.location.origin}${fullPath}`)
  const query = Object.fromEntries(searchParams)
  return ['expenses', 'incomes'].includes(kind) || { path: fullPath, query }
}
