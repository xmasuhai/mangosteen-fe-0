import { computed, defineComponent, type PropType } from 'vue'
import { DateTime } from '@/shared/dateTime.ts'

/**
 * @Description: 日期时间格式化组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-28 17:17:09
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-28 17:34:39
 * @FilePath: src/components/format/DateTimeZone.tsx
 */
export const DateTimeZone = defineComponent({
  name: 'DateTimeZone',
  props: {
    value: { type: [String, Date] as PropType<string | Date>, required: true },
    format: { type: String, default: 'YYYY-MM-DD' },
  },
  setup(_props, _ctx) {
    const dateTime = computed(() => new DateTime(_props.value).format(_props.format))

    return () => <time datetime={dateTime.value}>{dateTime.value}</time>
  },
})
