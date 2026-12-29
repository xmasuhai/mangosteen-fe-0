import { defineComponent, onMounted, ref } from 'vue'
import { cn } from 'cn'
import { useReturnToQueryStr } from '@/hooks/useReturnToQueryStr.ts'
import { requestMePromise } from '@/apis/v1/me.ts'
import type { User } from '@/global'
import { useRouter } from 'vue-router'
import { showConfirmDialog } from 'vant'
import { useEventWithCompLifeCycle } from '@/hooks/useEventWithCompLifeCycle.ts'
import { genNotifier } from '@/shared/events/genNotifier.ts'
import { sleepPromise } from '@/shared/sleepPromise.ts'
import { useOverlayStore } from '@/stores/useOverlayStore.ts'

/**
 * @Description: 划出浮层用户头
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 14:56:48
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-29 17:56:30
 * @FilePath: src/components/overlay/OverlayUserHeader.tsx
 */
export const OverlayUserHeader = defineComponent({
  name: 'OverlayUserHeader',
  setup(_props, _ctx) {
    const { emit } = useEventWithCompLifeCycle('notify', genNotifier({}))
    const { closeOverlay } = useOverlayStore()
    const router = useRouter()
    const { routeGuardPathWithReturnTo } = useReturnToQueryStr()
    const userRef = ref<Partial<User>>()
    onMounted(async () => {
      const response = await requestMePromise
      userRef.value = response?.data?.resource
    })
    const logout = async () => {
      await showConfirmDialog({ message: '确定退出登录吗？' })
      userRef.value = {}
      window.localStorage.removeItem('jwt')
      emit({ type: 'success', message: '已退出登录' })
      await sleepPromise(800)
      closeOverlay()
      void router.replace(routeGuardPathWithReturnTo)
    }
    const toLogin = () => router.push(routeGuardPathWithReturnTo)
    const onClick = () => (userRef.value ? logout() : toLogin())
    return () => (
      <section
        class={cn(
          '@container',
          'p-y-2em p-x-1em',
          'bg-[var(--overlay-user-bg)] text-[var(--overlay-user-text)]',
        )}>
        <h2 class="w-60 truncate text-[clamp(1.5rem,24px,2.5rem)]">
          {userRef.value?.name ?? userRef.value?.email ?? '未登录用户'}
        </h2>

        <span onClick={onClick}>{userRef.value ? '退出登录' : '点击这里登录'}</span>
      </section>
    )
  },
})
