import { type RouteLocationNormalizedGeneric, useRoute } from 'vue-router'

type ReturnToQueryOptions = {
  return_to_query_key?: string
  route?: RouteLocationNormalizedGeneric
}

const defaultOptions = {
  return_to_query_key: 'return_to',
  route: useRoute(),
}

/**
 * @Description: 返回路径查询参数
 * @Author: xmasuhai
 * @Date: 2026-12-25 16:40:59
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 17:09:48
 * @FilePath: src/hooks/useReturnToQueryStr.ts
 */
export const useReturnToQueryStr = (options: ReturnToQueryOptions = defaultOptions) => {
  const { return_to_query_key = 'return_to', route = useRoute() } = options ?? defaultOptions
  const encodedReturnToPath = encodeURIComponent(`${route.fullPath}`)
  const return_to_path = `${return_to_query_key}=${encodedReturnToPath}`
  const return_to_path_without_key = `${encodedReturnToPath}`

  return {
    return_to_path,
    return_to_path_without_key,
  }
}
