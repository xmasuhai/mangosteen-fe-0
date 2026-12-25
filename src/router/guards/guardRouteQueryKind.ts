import type { RouteLocationNormalizedGeneric } from 'vue-router'
import type { TabKind } from '@/global'
import { useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus.ts'

const { emit } = useGlobalHintsBus('query-kind-guard')

/**
 * @Description: 路由查询参数 kind 校验
 * @Author: xmasuhai
 * @Date: 2026-12-25 18:29:10
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 22:41:06
 * @FilePath: src/router/guards/guardRouteQueryKind.ts
 */
export const guardRouteQueryKind = (to: RouteLocationNormalizedGeneric) => {
  const kind = to.query.kind?.toString() as TabKind
  const isKindLegal = ['expenses', 'incomes'].includes(kind)
  if (!isKindLegal) emit()
  return isKindLegal
}
