import type { FunctionalComponent } from 'vue'
import wp from '@/modules/welcome/WelcomePage.module.scss'
import { SvgIcon } from '@/components/icons/SvgIcon.tsx'
import { WelcomeSkipper } from '@/modules/welcome/WelcomeSkipper.tsx'
import { cn } from 'cn'

/**
 * @Description: 欢迎页：云朵
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-09-24 13:14:07
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-10 13:25:52
 * @FilePath: src/modules/welcome/Welcome4thPage.tsx
 */
export const Welcome4thPage: FunctionalComponent = () => (
  <>
    <SvgIcon class={wp.logo} name="cloud" />
    <div class={wp.description}>
      <h2>云备份</h2>
      <h2>再也不怕数据丢失</h2>
    </div>
    <div class={wp['to-next-page']}>
      <WelcomeSkipper
        ifFixed={false}
        text="开启应用"
        class={cn('color-[var(--welcome-text-primary-color)] text-32px font-bold')}
      />
    </div>
  </>
)

Welcome4thPage.displayName = 'Welcome4thPage'
