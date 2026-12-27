import { useRouter, type RouteLocationRaw } from 'vue-router'

interface VueRouterHistoryState {
  back?: string | null
  current?: string
  forward?: string | null
  position?: number
  replaced?: boolean
  scroll?: { left: number; top: number } | null
}

/**
 * @Description: 安全回退
 * @Author: xmasuhai
 * @Date: 2026-12-27 16:08:33
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-27 16:09:01
 * @FilePath: src/hooks/useSafeBack.ts
 */
export function useSafeBack(defaultFallback: RouteLocationRaw = '/') {
  const router = useRouter()

  /**
   * 判断当前站内历史栈是否可回退
   */
  const canGoBack = (): boolean => {
    if (typeof window === 'undefined') return false
    const state = window.history.state as VueRouterHistoryState | null
    return Boolean(state?.back)
  }

  /**
   * 安全回退：有上一页则 back()，否则 replace() 到兜底页
   */
  const safeBack = (fallback: RouteLocationRaw = defaultFallback) => {
    if (canGoBack()) {
      router.back()
    } else {
      return router.replace(fallback)
    }
  }

  return {
    canGoBack,
    safeBack,
  }
}
