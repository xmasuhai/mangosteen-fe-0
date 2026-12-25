import type { RouteLocationNormalizedGeneric } from 'vue-router'

/**
 * @Description:
 * @Author: xmasuhai
 * @Date: 2026-12-25 18:30:50
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 18:30:56
 * @FilePath: src/router/guards/guardRouteQueryId.ts
 */
export const guardRouteQueryId = (to: RouteLocationNormalizedGeneric) => {
  const id = parseInt(to.params.id!.toString())
  return !!id && !Number.isNaN(id)
}
