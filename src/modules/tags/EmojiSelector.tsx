import { computed, defineComponent, type PropType, ref, type VNode, watch } from 'vue'
import { cn } from 'cn'
import { type EmojiMainTopic } from '@/const/emojiTopicList.ts'
import { EmojiMainTopicNav } from '@/modules/tags/emoji/EmojiMainTopicNav.tsx'
import { EmojiUnicodeList } from '@/modules/tags/emoji/EmojiUnicodeList.tsx'
import { getMainTopicByEmoji } from '@/shared/emoji/getMainTopicByEmoji.ts'

/**
 * @Description: 颜文字选择器
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-17 22:14:34
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-26 15:00:45
 * @FilePath: src/modules/tags/EmojiSelector.tsx
 */
export const EmojiSelector = defineComponent({
  name: 'EmojiSelector',
  props: {
    modelValue: { type: String as PropType<string>, default: '' },
    hasError: { type: Boolean as PropType<boolean>, default: false },
    extraHint: { type: [String, Object] as PropType<string | VNode> },
  },
  emits: ['update:extraHint', 'update:modelValue'],
  setup(_props, _ctx) {
    const selectedMainTopic = ref<EmojiMainTopic>(getMainTopicByEmoji(_props.modelValue) || '表情')
    const selectedEmoji = ref(_props.modelValue ?? '')
    const selectedEmojiHint = ref('')

    const extraHintNodeCompRef = computed<VNode>(() => (
      <>
        <span class={cn('text-24px wag mr-[.25em] inline-block')}>{selectedEmoji.value}</span>
        <span class="text-16px animation-rainbow color-[var(--vp-c-brand-next)]">
          {selectedEmojiHint.value}
        </span>
      </>
    ))

    const clearEmoji = () => {
      selectedEmoji.value = ''
      selectedEmojiHint.value = ''
      _ctx.emit('update:modelValue', '')
      _ctx.emit('update:extraHint', '')
    }

    watch([selectedEmoji, selectedEmojiHint], () => {
      _ctx.emit('update:modelValue', selectedEmoji.value)
      _ctx.emit('update:extraHint', extraHintNodeCompRef.value)
    })

    watch(
      () => _props.modelValue,
      (newV) => {
        const initialMainTopic = getMainTopicByEmoji(newV)
        selectedEmoji.value = newV
        if (!newV || !initialMainTopic || newV === '') {
          clearEmoji()
          return
        }
        selectedMainTopic.value = initialMainTopic
      },
    )

    return () => (
      <div
        class={cn(
          'min-h-[var(--input-min-height)] max-w-full flex-grow-1',
          'b-1 text-14px rounded-[var(--input-radius)]',
          _props.hasError ? 'b-[var(--error-color)]' : 'b-[var(--input-border-color)]',
        )}>
        <EmojiMainTopicNav v-model:mainTopic={selectedMainTopic.value} />
        <EmojiUnicodeList
          v-model:selectedMainTopic={selectedMainTopic.value}
          v-model:emoji={selectedEmoji.value}
          v-model:emojiHint={selectedEmojiHint.value}
        />
      </div>
    )
  },
})
