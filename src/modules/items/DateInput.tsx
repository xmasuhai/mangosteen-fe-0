import { defineComponent, ref, useModel, type PropType } from 'vue'
import { SvgIcon } from '@/components/icons/SvgIcon.tsx'
import { DatePickerPopup } from '@/components/form/DatePickerPopup.tsx'
import { DateTime } from '@/shared/dateTime'

/**
 * @Description: 日期输入
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-15 23:51:13
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 14:41:12
 * @FilePath: src/modules/items/DateInput.tsx
 */
export const DateInput = defineComponent({
  name: 'DateInput',
  props: {
    happenedAt: { type: String as PropType<string>, default: new DateTime().genDateStr() },
  },
  emits: ['update:happenedAt'],
  setup(_props, _ctx) {
    const datePickerVisibleRef = ref(false)
    const happenedAt = useModel(_props, 'happenedAt')
    const toggleDatePicker = () => {
      datePickerVisibleRef.value = !datePickerVisibleRef.value
    }

    return () => (
      <span class="flex items-center justify-start">
        <SvgIcon
          onClick={toggleDatePicker}
          name="salary-calendar"
          class="size-2em mx-1 fill-[var(--main)]"
        />
        <span class="animation-rainbow text-14px color-[var(--vp-c-brand-next)] font-mono">
          <span onClick={toggleDatePicker}>{_props.happenedAt}</span>
          <DatePickerPopup
            v-model:popupVisible={datePickerVisibleRef.value}
            v-model:dateStr={happenedAt.value}
          />
        </span>
      </span>
    )
  },
})
