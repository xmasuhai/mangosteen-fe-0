import { defineComponent, useModel, type PropType } from 'vue'
import { AmountNumberOutput } from '@/modules/items/AmountNumberOutput.tsx'
import { Numpad } from '@/modules/items/Numpad.tsx'
import { DateInput } from '@/modules/items/DateInput.tsx'

/**
 * @Description: 输入键盘组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 22:46:46
 * @LastEditors: xmasuhai <xmasuhai@163.com>
 * @LastEditTime: 2026-10-16 19:59:15
 * @FilePath: src/modules/items/InputPad.tsx
 */
export const InputPad = defineComponent({
  name: 'InputPad',
  props: {
    happenAt: { type: String as PropType<string>, default: '', },
    amount: { type: Number as PropType<number>, default: 0, },
  },
  emits: ['update:happenAt', 'update:amount', 'submit'],
  setup(_props, _ctx) {
    const happenAtValue = useModel(_props, 'happenAt')
    const amountValue = useModel(_props, 'amount')
    return () => (
      <>
        {/* 日期输入、金额显示 */}
        <div class="flex justify-between items-center min-h-69px py-1em b-t-[var(--pad-border-color)] b-t-1">
          <DateInput
            v-model:happenAt={happenAtValue.value} />
          <AmountNumberOutput class="mr-4" />
        </div>
        {/* 数字键盘 */}
        <Numpad
          onSubmit={() => _ctx.emit('submit')}
          v-model:amount={amountValue.value} />
      </>
    )
  },
})
