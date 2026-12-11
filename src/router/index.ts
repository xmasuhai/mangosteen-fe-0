import { createRouter } from 'vue-router'
import { routes } from '@/router/routes.ts'
import { routerHistory } from '@/router/routerHistory.ts'
import { refreshMe, requestMePromise } from '@/apis/v1/me.ts'

const router = createRouter({
  history: routerHistory,
  routes,
})

// 引入即执行复制并获取用户信息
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
    // 断言已有值
    return await requestMePromise!.then(
      () => true,
      () => `/sign_in?return_to=${to.path}`,
    )
  }
})

export default router
