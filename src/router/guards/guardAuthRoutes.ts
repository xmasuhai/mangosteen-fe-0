import type { RouteLocationNormalizedGeneric } from 'vue-router'
import { requestMePromise } from '@/apis/v1/me.ts'
import { useReturnToQueryStr } from '@/hooks/useReturnToQueryStr.ts'

/**
 * @Description: 所有受保护路由，需要判断登录状态来决定是否跳转
 * @Author: xmasuhai
 * @Date: 2026-12-24 18:23:07
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 17:05:54
 * @FilePath: src/router/guards/guardAuthRoutes.ts
 */
export const guardAuthRoutes = (to: RouteLocationNormalizedGeneric) => [
  () => true,
  // 鉴权失败，无需再次拦截请求错误
  // 直接返回登录页，并且携带 return_to 查询参数
  // 会在登录页再次请求鉴权，由响应拦截器统一处理请求错误
  () =>
    requestMePromise!.then(
      () => true,
      // 鉴权失败，无需再次拦截请求错误
      // 直接返回登录页，并且携带 return_to 查询参数
      // 会在登录页再次请求鉴权，由响应拦截器统一处理请求错误
      (_error) => {
        const { return_to_path } = useReturnToQueryStr({ route: to })
        // 错误状态已处理，成功返回跳转路径
        return `/sign_in?${return_to_path}`
      },
    ),
]
