import type { RouteRecordRaw } from 'vue-router'
import { StartAccountsView } from '@/views/StartAccountsView.tsx'
import { ItemsView } from '@/views/ItemsView.tsx'
import { ItemListView } from '@/views/ItemListView.tsx'
import { ItemCreate } from '@/views/ItemCreate.tsx'
import { TagView } from '@/views/TagView.tsx'
import { TagEditView } from '@/views/TagEditView'
import { TagCreateView } from '@/views/TagCreateView.tsx'
import { SignInView } from '@/views/SignInView.tsx'
import { StatisticsView } from '@/views/StatisticsView.tsx'
import { ExportView } from '@/views/ExportView.tsx'
import { NotifyView } from '@/views/NotifyView.tsx'
import { TechStackView } from '@/views/TechStackView.tsx'
import { welcomeRouter } from '@/router/welcomeRouter.ts'
import { guardRouteQueryKind } from '@/router/guards/guardRouteQueryKind.ts'
import { guardRouteQueryId } from '@/router/guards/guardRouteQueryId.ts'
import { useTagKindQueryToTextProps } from '@/hooks/useTagKindQueryToTextProps.ts'

/**
 * @Description: 路由表
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-09-22 20:47:37
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-26 11:12:57
 * @FilePath: src/router/routes.ts
 */
export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/welcome/1',
  },
  welcomeRouter,
  { path: '/sign_in', name: 'signIn', component: SignInView },
  { path: '/start', name: 'startAccounts', component: StartAccountsView },
  { path: '/statistics', name: 'statistics', component: StatisticsView },
  { path: '/export', name: 'export', component: ExportView },
  { path: '/notify', name: 'notify', component: NotifyView },
  { path: '/tech_stack', name: 'techStack', component: TechStackView },
  /* 记账项目相关：项目列表页、创建页 */
  {
    path: '/items',
    name: 'items',
    component: ItemsView,
    children: [
      {
        path: '',
        name: 'ItemListView',
        component: ItemListView,
      },
      {
        path: 'create',
        component: ItemCreate,
      },
    ],
  },
  /* 标签项目相关：标签详细页、创建页 */
  {
    path: '/tags',
    name: 'tags',
    component: TagView,
    props: useTagKindQueryToTextProps,
    children: [
      { path: '', name: 'tagDefault', redirect: '/tags/create' },
      {
        path: 'create',
        name: 'tagCreate',
        component: TagCreateView,
        beforeEnter: [guardRouteQueryKind],
      },
      {
        path: 'edit',
        name: 'tagEdit',
        beforeEnter: [guardRouteQueryKind, guardRouteQueryId],
        children: [
          {
            path: '',
            name: 'tagEditEmptyId',
            redirect: '/tags/edit/:id',
          },
          {
            path: ':id',
            component: TagEditView,
          },
        ],
      },
    ],
  },
]
