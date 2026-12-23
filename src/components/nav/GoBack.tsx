import { defineComponent, type PropType } from 'vue'
import { SvgIcon } from '../icons/SvgIcon'
import { useRoute, useRouter } from 'vue-router'

export const GoBack = defineComponent({
  props: {
    propName: {
      type: String as PropType<string>,
    },
  },
  setup: (_props, _context) => {
    const route = useRoute()
    const router = useRouter()
    const goBack = () => {
      const return_to = route.query.return_to?.toString()
      return return_to ? router.replace(return_to) : router.back()
    }
    return () => <SvgIcon name="back-arrow" onClick={goBack} class="flip-360 size-[24px]" />
  },
})
