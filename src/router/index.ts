import { createRouter } from 'vue-router'
import { routes } from '@/router/routes.ts'
import { routerHistory } from '@/router/routerHistory.ts'
import { refreshMe } from '@/apis/v1/me.ts'
import { guardSignIn } from '@/router/guards/guardSignIn.ts'
import { guardWhitelist } from '@/router/guards/guardWhitelist.ts'
import { guardAuthRoutes } from '@/router/guards/guardAuthRoutes.ts'

const router = createRouter({
  history: routerHistory,
  routes,
})

/**
 * 引入即执行请求并获取用户信息，并覆盖 requestMePromise
 * 不会重复请求，复用 refreshMe 结果
 * */
void refreshMe()

// 全局前置守卫
router.beforeEach((to, _from) => {
  const conditionHandlerList = [guardSignIn(to), guardWhitelist(to), guardAuthRoutes(to)] as const
  const matched = conditionHandlerList.find(([condition]) => condition?.())
  if (!matched) return false
  const [, handler] = matched
  return handler?.()
})

export default router
