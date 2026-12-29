import type { RouteLocationNormalizedGeneric } from 'vue-router'
import { refreshMe, requestMePromise } from '@/apis/v1/me.ts'
import { useGlobalHintsBus } from '@/shared/events/useGlobalHintsBus.ts'

const { emit } = useGlobalHintsBus('sign-in-notify')

/**
 * @Description: 登录页已成功登录，并且查询参数中已有 return_to 参数，则直接导航到 return_to 地址
 * @Description: 'sign-in-notify' 事件已在 '@/App.tsx' 中注册
 * @Author: xmasuhai
 * @Date: 2026-12-24 18:20:45
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-29 14:51:22
 * @FilePath: src/router/guards/guardSignIn.ts
 */
export const guardSignIn = (to: RouteLocationNormalizedGeneric) => {
  const returnTo = to.query.return_to?.toString() ?? ''
  // 重新验证登录请求
  if (returnTo) {
    void refreshMe()
  }
  return [
    () => to.path === '/sign_in' && typeof returnTo === 'string' && !!returnTo,
    () =>
      requestMePromise!.then(
        () => {
          emit({ type: 'primary', message: '您已登录，未跳转' })
          return returnTo
        },
        () => {
          emit({ type: 'warning', message: '请先登录' })
          return true
        },
      ),
  ] as const
}
