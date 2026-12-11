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
  for (const key in whiteListHash) {
    const value = whiteListHash[key]
    if (value === 'exact' && to.path === key) {
      return true
    }
    if (value === 'startWith' && to.path.startsWith(key)) {
      return true
    }
  }

  return requestMePromise!.then(
    () => true,
    // 鉴权失败，无需再次拦截请求错误，直接返回守卫路由，会在登录页再次请求鉴权，由响应拦截器统一处理请求错误
    () => `/sign_in?return_to=${to.path}`,
  )
})

export default router
