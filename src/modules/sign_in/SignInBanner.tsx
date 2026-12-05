import { SvgIcon } from '@/components/icons/SvgIcon'
import { defineComponent } from 'vue'

export const SignInBanner = defineComponent({
  name: 'SignInBanner',
  setup: (/* props, context */) => () => (
    <div class="flex flex-col justify-center items-center pt-42px">
      <SvgIcon name="mangosteen" class="w-64px h-68px" />
      <h1 class="text-[var(--app-name-text)] text-2em font-bold">山竹记账</h1>
    </div>
  )
})
