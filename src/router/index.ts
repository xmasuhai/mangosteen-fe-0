import { createRouter } from 'vue-router'
import { routes } from '@/router/routes.ts'
import { routerHistory } from '@/router/routerHistory.ts'
import { refreshMe, requestMePromise } from '@/apis/v1/me.ts'

const router = createRouter({
  history: routerHistory,
  routes,
})

// 引入即执行请求并获取用户信息，并覆盖 requestMePromise
void refreshMe()

const whiteListHash: Record<string, 'exact' | 'startWith'> = {
  '/': 'exact',
  '/start': 'exact',
  '/sign_in': 'startWith',
  '/welcome': 'startWith',
}

// 全局前置守卫
router.beforeEach((to, _from) => {
  // 登录页已成功登录，并且查询参数中已有 return_to 参数，则直接导航到 return_to 地址
  const returnTo = to.query.return_to
  if (to.path === '/sign_in' && typeof returnTo === 'string' && returnTo) {
    return requestMePromise!.then(
      () => returnTo,
      () => true,
    )
  }

  // 放行白名单
  for (const key in whiteListHash) {
    const value = whiteListHash[key]
    if (value === 'exact' && to.path === key) {
      return true
    }
    if (value === 'startWith' && to.path.startsWith(key)) {
      return true
    }
  }

  // 所有受保护路由，需要判断登录状态来决定是否跳转
  return requestMePromise!.then(
    () => true,
    // 鉴权失败，无需再次拦截请求错误
    // 直接返回登录页，并且携带 return_to 查询参数
    // 会在登录页再次请求鉴权，由响应拦截器统一处理请求错误
    (_error) => {
      const query = to.query ?? {}
      const params = new URLSearchParams(query as Record<string, string>)
      const paramsStr = params.toString() ? `?${params.toString()}` : ''
      const encodedReturnToPath = encodeURIComponent(`${to.path}${paramsStr}`)
      return `/sign_in?return_to=${encodedReturnToPath}`
    },
  )
})

export default router
