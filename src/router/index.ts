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

// 全局前置守卫
router.beforeEach(async (to, _from) => {
  if (
    to.path === '/' ||
    to.path === '/start' ||
    to.path.startsWith('/sign_in') ||
    to.path.startsWith('/welcome')
  ) {
    return true
  } else {
    // 断言已有值，成功登录后，已经执行过 refreshMe，requestMePromise 状态已被覆盖，不再重新请求
    return await requestMePromise!.then(
      () => true,
      // 鉴权失败，无需再次拦截请求错误，直接返回守卫路由，会在登录页再次请求鉴权，由响应拦截器统一处理请求错误
      async () => `/sign_in?return_to=${to.path}`,
    )
  }
})

export default router
