import { defineComponent, type PropType, reactive, ref, useModel } from 'vue'
import { Overlay } from 'vant'
import { FormContainer } from '@/components/form/FormContainer.tsx'
import { FormItem } from '@/components/form/FormItem.tsx'
import cssVars from '@/assets/styles/vars.module.scss'
import { DateTime } from '@/shared/dateTime.ts'
import type { DateTab } from '@/global'
import { cn } from 'cn'

/**
 * @Description: 自定义日期范围弹出框
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-23 18:16:07
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 23:28:01
 * @FilePath: src/modules/items/CustomDateRangeOverlay.tsx
 */
export const CustomDateRangeOverlay = defineComponent({
  name: 'CustomDateRangeOverlay',
  props: {
    visibleValue: { type: Boolean as PropType<boolean>, default: false },
    customStartDate: { type: String as PropType<string>, default: '' },
    customEndDate: { type: String as PropType<string>, default: '' },
  },
  emits: ['update:visibleValue', 'update:customStartDate', 'update:customEndDate'],
  setup(_props, _ctx) {
    const { zIndexFloatOverlay } = cssVars
    const visibleValue = useModel(_props, 'visibleValue')
    const lastStarDate = ref(_props.customStartDate)
    const lastEndDate = ref(_props.customEndDate)
    const customStartDate = useModel(_props, 'customStartDate')
    const customEndDate = useModel(_props, 'customEndDate')

    const tempDate = reactive<Pick<DateTab, 'start' | 'end'>>({
      start: new DateTime().format(),
      end: new DateTime().format(),
    })

    const onSubmitCustomDateRange = (e: SubmitEvent) => {
      e.preventDefault()
      visibleValue.value = false
      lastStarDate.value = tempDate.start ?? ''
      lastEndDate.value = tempDate.end ?? ''
      customStartDate.value = lastStarDate.value
      customEndDate.value = lastEndDate.value
    }

    const onCancelCustomDateRange = () => {
      visibleValue.value = false
      customStartDate.value = lastStarDate.value
      customEndDate.value = lastEndDate.value
    }

    const startDateVisibleRef = ref(false)
    const endDateVisibleRef = ref(false)
    return () => (
      <Overlay
        z-index={zIndexFloatOverlay}
        show={visibleValue.value}
        onClick={onCancelCustomDateRange}
        teleport="body"
        class="flex items-center justify-center bg-[var(--overlay-mask-bg)]">
        <div
          onClick={(e: MouseEvent) => e.stopPropagation()}
          class="bg-[var(--overlay-bg)] w-80vw h-[clamp(360px,36vh,400px)] rounded-4">
          <header
            class={cn(
              'py-12px px-1em rounded-t-4 b-1px b-[var(--main)]',
              'bg-[var(--main)] text-[var(--dialog-header-text)]',
              'translate-y-[-1px]',
            )}>
            请选择时间
          </header>
          <main>
            <FormContainer onSubmit={onSubmitCustomDateRange}>
              <FormItem
                type="date"
                label="开始时间"
                v-model={tempDate.start}
                v-model:visibleValue={startDateVisibleRef.value}
              />
              <FormItem
                type="date"
                label="结束时间"
                v-model={tempDate.end}
                v-model:visibleValue={endDateVisibleRef.value}
              />
              <footer class="flex flex-row flex-nowrap justify-between mt-1em gap-[.5em] children:(w-[calc(50%-.5em)])">
                <FormItem
                  type="button"
                  onClick={onCancelCustomDateRange}
                  buttonConfig={{ level: 'default', text: '取 消' }}
                />
                <FormItem type="submit" buttonConfig={{ level: 'primary', text: '确 认' }} />
              </footer>
            </FormContainer>
          </main>
        </div>
      </Overlay>
    )
  },
})
