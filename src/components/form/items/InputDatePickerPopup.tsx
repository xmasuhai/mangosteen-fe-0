import { defineComponent, useModel, type PropType, computed } from 'vue'
import { cn } from 'cn'
import { DatePickerPopup } from '@/components/form/DatePickerPopup.tsx'
import { InputText } from '@/components/form/items/InputText.tsx'

/**
 * @Description: 输入框带日期选择弹出框
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-23 14:20:07
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-28 22:45:48
 * @FilePath: src/components/form/items/InputDatePickerPopup.tsx
 */
export const InputDatePickerPopup = defineComponent({
  name: 'InputDatePickerPopup',
  props: {
    title: { type: String as PropType<string> },
    error: { type: String as PropType<string> },
    forId: { type: String as PropType<string> },
    modelValue: { type: String as PropType<string>, default: '' },
    visibleValue: { type: Boolean as PropType<boolean>, default: false },
    placeholder: { type: String as PropType<string>, default: '' },
  },
  emits: ['update:modelValue', 'update:visibleValue'],
  setup(_props, _ctx) {
    const selectValue = useModel(_props, 'modelValue')
    const visibleValue = useModel(_props, 'visibleValue')
    const toggleDatePickerPopup = (e: PointerEvent) => {
      e.preventDefault()
      visibleValue.value = !visibleValue.value
    }

    const getLabelFor = computed(() => `form-item-input-date-picker-${_props.forId}`)

    return () => (
      <>
        <InputText
          type="date"
          error={_props.error}
          v-model={selectValue.value}
          forId={getLabelFor.value}
          readonly={true}
          placeholder={_props.placeholder}
          onClick={toggleDatePickerPopup}
          class={cn(
            'p-x-1em text-18px',
            'b-1 rounded-[var(--input-radius)] shadow-[inset_0_0_3px_var(--input-shadow)]',
            _props.error ? 'b-[var(--error-color)]' : 'b-[var(--input-border-color)]',
          )}
        />
        <DatePickerPopup
          title={_props.title}
          v-model:popupVisible={visibleValue.value}
          v-model:dateStr={selectValue.value}
        />
      </>
    )
  },
})
