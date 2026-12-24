import type { RouteLocationNormalizedGeneric } from 'vue-router'
import { requestMePromise } from '@/apis/v1/me.ts'

/**
 * @Description: 登录页已成功登录，并且查询参数中已有 return_to 参数，则直接导航到 return_to 地址
 * @Author: xmasuhai
 * @Date: 2026-12-24 18:20:45
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-24 18:30:49
 * @FilePath: src/router/guards/guardSignIn.ts
 */
export const guardSignIn = (to: RouteLocationNormalizedGeneric) => {
  const returnTo = to.query.return_to?.toString() ?? ''

  return [
    () => to.path === '/sign_in' && typeof returnTo === 'string' && !!returnTo,
    () =>
      requestMePromise!.then(
        () => returnTo,
        () => true,
      ),
  ] as const
}
