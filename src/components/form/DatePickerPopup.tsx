import { defineComponent, type PropType, ref, useModel } from 'vue'
import { DatePicker, Popup } from 'vant'
import { DateTime } from '@/shared/dateTime.ts'
import { genDateStr } from '@/const/genDateStr.ts'

/**
 * @Description: 弹出日期选择器组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-22 14:44:36
 * @LastEditors: xmasuhai <xmasuhai@163.com>
 * @LastEditTime: 2026-11-05 22:27:52
 * @FilePath: src/components/form/DatePickerPopup.tsx
 */
export const DatePickerPopup = defineComponent({
  name: 'DatePickerPopup',
  props: {
    title: { type: String as PropType<string>, default: '选择年月日' },
    popupVisible: { type: Boolean as PropType<boolean>, default: false },
    dateStr: { type: String as PropType<string>, default: () => genDateStr() },
    ifCloseOnClickOverlay: { type: Boolean as PropType<boolean>, default: true },
  },
  emits: ['update:popupVisible', 'update:dateStr'],
  setup(_props,/* _ctx */) {
    const lastDateStrRef = ref<string>(_props.dateStr ?? genDateStr())
    const [minDate, maxDate] = [
      new DateTime(new Date()).add(-1, 'year').getRawDate(),
      new DateTime(new Date()).add(1, 'year').getRawDate(),
    ]
    const popupVisible = useModel(_props, 'popupVisible')
    const getDateStrArrayTransfer = useModel(_props, 'dateStr', {
      // '2026-10-22' -> [2026, 10, 22]
      get: (value: string) => value.split('-'),
      // [2026, 10, 22] -> '2026-10-22'
      set: (value: string[]) => value.join('-'),
    })
    const confirmDate = ({ selectedValues }: { selectedValues: string[] }) => {
      lastDateStrRef.value = selectedValues.join('-') // '2026-10-22'
      getDateStrArrayTransfer.value = selectedValues // [2026, 10, 22]
      popupVisible.value = false
    }
    const cancelDate = (e: MouseEvent) => {
      e?.preventDefault?.()
      e?.stopPropagation?.()
      getDateStrArrayTransfer.value = lastDateStrRef.value.split('-') // [2026, 10, 22]
      popupVisible.value = false
    }
    return () => (
      <Popup
        position="bottom"
        round
        close-on-click-overlay={_props.ifCloseOnClickOverlay}
        onClickOverlay={cancelDate}
        v-model:show={popupVisible.value}
        onClose={cancelDate}>
        <DatePicker
          title={_props.title}
          v-model={getDateStrArrayTransfer.value}
          minDate={minDate}
          maxDate={maxDate}
          onConfirm={confirmDate}
          onCancel={cancelDate}
        />
      </Popup>
    )
  },
})
