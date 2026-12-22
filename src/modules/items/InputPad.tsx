import { defineComponent, useModel, type PropType } from 'vue'
import { AmountNumberOutput } from '@/modules/items/AmountNumberOutput.tsx'
import { Numpad } from '@/modules/items/Numpad.tsx'
import { DateInput } from '@/modules/items/DateInput.tsx'
import { DateTime } from '@/shared/dateTime';

/**
 * @Description: 输入面板组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 22:46:46
 * @LastEditors: xmasuhai <xmasuhai@163.com>
 * @LastEditTime: 2026-10-16 19:59:15
 * @FilePath: src/modules/items/InputPad.tsx
 */
export const InputPad = defineComponent({
  name: 'InputPad',
  props: {
    happenedAt: { type: String as PropType<string>, default: new DateTime().genDateStr(), },
    amount: { type: Number as PropType<number>, default: 0, },
    onSubmit: { type: Function as PropType<() => void>, default: () => void 0, },
  },
  emits: ['update:happenedAt', 'update:amount', 'submit'],
  setup(_props, _ctx) {
    const happenedAt = useModel(_props, 'happenedAt')
    const amount = useModel(_props, 'amount')
    return () => (
      <>
        {/* 日期输入、金额显示 */}
        <div class="flex justify-between items-center min-h-69px py-1em b-t-[var(--pad-border-color)] b-t-1">
          <DateInput
            v-model:happenedAt={happenedAt.value} />
          <AmountNumberOutput class="mr-4" />
        </div>
        {/* 数字键盘 */}
        <Numpad
          onSubmit={_props.onSubmit}
          v-model:amount={amount.value} />
      </>
    )
  },
})
