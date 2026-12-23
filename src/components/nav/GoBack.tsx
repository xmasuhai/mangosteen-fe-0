import { defineComponent, type PropType } from 'vue'
import { SvgIcon } from '../icons/SvgIcon'
import { useRouter } from 'vue-router'

export const GoBack = defineComponent({
  props: {
    propName: {
      type: String as PropType<string>,
    },
  },
  setup: (_props, _context) => {
    const router = useRouter()
    const goBack = () => {
      router.back()
    }
    return () => <SvgIcon name="back-arrow" onClick={goBack} class="flip-360 size-[24px]" />
  },
})
