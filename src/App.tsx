import { defineComponent } from 'vue'
import { RouterView } from 'vue-router'
import { genNotifier } from '@/shared/events/genNotifier.ts'
import { type EventTupleList, useGlobalEvents } from '@/shared/events/useGlobalEvents.ts'

export const App = defineComponent({
  setup(/*props, ctx*/) {
    const eventList = [
      ['query-kind-guard', genNotifier({ type: 'danger', message: 'kind 传参错误' })],
      ['query-id-guard', genNotifier({ type: 'danger', message: 'id 传参错误' })],
      ['sign-in-notify', genNotifier({ type: 'success', message: '登录通知' })],
      ['response-error-hint', genNotifier({ type: 'danger', message: '请求响应错误' })],
    ] satisfies EventTupleList[]

    useGlobalEvents(eventList)

    return () => (
      <div class="container">
        <RouterView />
      </div>
    )
  },
})
