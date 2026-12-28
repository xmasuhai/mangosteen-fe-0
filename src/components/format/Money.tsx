import { defineComponent, type PropType } from 'vue'

/**
 * @Description: 金额格式化组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-28 16:17:05
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-28 17:33:15
 * @FilePath: src/components/format/Money.tsx
 */
export const Money = defineComponent({
  name: 'Money',
  props: {
    currencySign: { type: String as PropType<string>, default: '¥' },
    amount: { type: Number as PropType<number>, default: 0, required: true },
    unit: { type: String as PropType<string>, default: '元' },
    baseMagnification: { type: Number as PropType<number>, default: 100 },
  },
  setup(_props, _ctx) {
    const padZero = (amount: number) => {
      const amountStr = amount.toString()
      const dotIndex = amountStr.indexOf('.')
      if (dotIndex < 0) {
        return amount.toString() + '.00'
      } else if (amountStr.substring(dotIndex).length === 2) {
        return amountStr + '0'
      } else {
        return amountStr
      }
    }
    return () => (
      <span itemscope itemtype={'https://schema.org'}>
        <meta itemprop="priceCurrency" content="CNY" />
        <span>{_props.currencySign}</span>
        <span itemprop="price" class="px-[.5em]">
          {padZero(_props.amount / _props.baseMagnification)}
        </span>
        <span>{_props.unit}</span>
      </span>
    )
  },
})
