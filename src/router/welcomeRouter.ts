import { Welcome1stPage } from '@/modules/welcome/Welcome1stPage.tsx'
import { Welcome2ndPage } from '@/modules/welcome/Welcome2ndPage.tsx'
import { Welcome3rdPage } from '@/modules/welcome/Welcome3rdPage.tsx'
import { Welcome4thPage } from '@/modules/welcome/Welcome4thPage.tsx'
import { WelcomeView } from '@/views/WelcomeView.tsx'
import type { RouteRecordRaw } from 'vue-router'

/**
 * @Description: 欢迎页路由
 * @Author: xmasuhai
 * @Date: 2026-12-10 13:40:24
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-10 13:45:08
 * @FilePath: src/router/welcomeRouter.ts
 */
export const welcomeRouter: RouteRecordRaw = {
  path: '/welcome',
  name: 'welcome',
  component: WelcomeView,
  beforeEnter: (_to, _from, next) =>
    JSON.parse(window.localStorage.getItem('if_welcome_skipped') ?? 'false')
      ? next('/start')
      : next(),
  children: [
    // { path: '', name: 'default', component: WelCome1stPage },
    { path: '', name: 'welcomeDefault', redirect: '/welcome/1' },
    { path: '1', name: 'welcomePig', components: { main: Welcome1stPage } },
    { path: '2', name: 'welcomeClock', components: { main: Welcome2ndPage } },
    { path: '3', name: 'welcomeChart', components: { main: Welcome3rdPage } },
    { path: '4', name: 'welcomeCloud', components: { main: Welcome4thPage } },
  ],
}
