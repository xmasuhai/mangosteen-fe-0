import type { RouteLocationNormalizedGeneric } from 'vue-router'
import { useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus.ts'

const { emit } = useGlobalHintsBus('query-id-guard')

/**
 * @Description: 路由查询参数 id 校验
 * @Author: xmasuhai
 * @Date: 2026-12-25 18:30:50
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 21:00:12
 * @FilePath: src/router/guards/guardRouteQueryId.ts
 */
export const guardRouteQueryId = (to: RouteLocationNormalizedGeneric) => {
  const id = parseInt((to.params.id ?? '')?.toString?.())
  const ifHasId = !!id && !Number.isNaN(id)
  if (!ifHasId || !to.params.id) emit()
  return ifHasId
}
