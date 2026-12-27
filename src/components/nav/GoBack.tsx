import { defineComponent, type PropType } from 'vue'
import { SvgIcon } from '../icons/SvgIcon'
import { useRoute, useRouter } from 'vue-router'
import { useSafeBack } from '@/hooks/useSafeBack.ts'

/**
 * @Description: 回退组件
 * @Description: 可以配置是否返回到 return_to 指定的路径
 * @Author: xmasuhai
 * @Date: 2026-12-24 00:09:51
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-27 16:13:32
 * @FilePath: src/components/nav/GoBack.tsx
 */

export const GoBack = defineComponent({
  props: {
    ifReturnToPath: { type: Boolean as PropType<boolean>, default: true },
    defaultFallback: { type: String as PropType<string>, default: '/' },
  },
  setup: (_props, _context) => {
    const route = useRoute()
    const router = useRouter()
    const { safeBack } = useSafeBack(_props.defaultFallback)
    const goBack = () => {
      const return_to = route.query.return_to?.toString()
      return return_to && _props.ifReturnToPath ? router.replace(return_to) : safeBack()
    }
    return () => <SvgIcon name="back-arrow" onClick={goBack} class="flip-360 size-[24px]" />
  },
})
