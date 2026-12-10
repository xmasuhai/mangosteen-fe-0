import { defineComponent, type PropType } from 'vue'
import { cn } from 'cn'
import { type RouteLocationRaw, RouterLink } from 'vue-router'

/**
 * @Description: 欢迎页跳过导航按钮
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-11 12:28:28
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-10 13:18:35
 * @FilePath: src/modules/welcome/WelcomeSkipper.tsx
 */
export const WelcomeSkipper = defineComponent({
  name: 'WelcomeSkipper',
  props: {
    to: { type: String as PropType<RouteLocationRaw>, required: true, default: '/start' },
    text: { type: String as PropType<string>, default: '跳过' },
    ifFixed: { type: Boolean as PropType<boolean>, default: true },
  },
  setup(_props, _ctx) {
    const onClick = () => {
      window.localStorage.setItem('if_welcome_skipped', JSON.stringify(true))
    }
    return () => (
      <section
        class={cn(
          'where:(color-[var(--title-text)] text-[1.5em])',
          _props.ifFixed ? 'top-0.5em right-0.5em fixed' : '',
        )}>
        <RouterLink to={_props.to} onClick={onClick}>
          {_ctx.slots.default?.() ?? _props.text}
        </RouterLink>
      </section>
    )
  },
})
