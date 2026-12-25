import { type RouteLocationNormalizedGeneric } from 'vue-router'
import { useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus.ts'

const { emit } = useGlobalHintsBus('query-kind-guard')

/**
 * @Description: 路由查询参数 kind 转换为文本，以供子组件外部传参-标题显示
 * @Author: xmasuhai
 * @Date: 2026-12-25 22:06:12
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 22:20:26
 * @FilePath: src/hooks/useTagKindQueryToTextProps.ts
 */
export const useTagKindQueryToTextProps = (route: RouteLocationNormalizedGeneric) => {
  const tagKindHash = {
    expenses: '支出',
    incomes: '收入',
  }
  const tagKind = route.query.kind as keyof typeof tagKindHash
  const tagKindText = tagKindHash[tagKind] ?? ''
  if (!tagKind || !tagKindText) emit()
  return {
    tagKindText,
  }
}
