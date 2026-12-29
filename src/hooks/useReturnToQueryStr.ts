import { type RouteLocationNormalizedGeneric, useRoute } from 'vue-router'

type ReturnToQueryOptions = {
  return_to_query_key?: string
  route?: RouteLocationNormalizedGeneric
  routeGuardPath?: string
}

const defaultOptions = {
  return_to_query_key: 'return_to',
  route: useRoute(),
  routeGuardPath: '/sign_in',
}

/**
 * @Description: 返回路径查询参数
 * @Author: xmasuhai
 * @Date: 2026-12-25 16:40:59
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-29 13:59:50
 * @FilePath: src/hooks/useReturnToQueryStr.ts
 */
export const useReturnToQueryStr = (options: ReturnToQueryOptions = defaultOptions) => {
  const {
    return_to_query_key = 'return_to',
    route = useRoute(),
    routeGuardPath = '/sign-in',
  } = options ?? defaultOptions
  const encodedReturnToPath = encodeURIComponent(`${route.fullPath}`)
  const return_to_path = `${return_to_query_key}=${encodedReturnToPath}`
  const return_to_path_without_key = `${encodedReturnToPath}`
  const routeGuardPathWithReturnTo = routeGuardPath + '?' + return_to_path

  return {
    return_to_path,
    return_to_path_without_key,
    routeGuardPathWithReturnTo,
  }
}
