import { computed, defineComponent, type PropType, ref, type VNode, watch } from 'vue'
import { cn } from 'cn'
import { type EmojiMainTopic } from '@/const/emojiTopicList.ts'
import { EmojiMainTopicNav } from '@/modules/tags/emoji/EmojiMainTopicNav.tsx'
import { EmojiUnicodeList } from '@/modules/tags/emoji/EmojiUnicodeList.tsx'

/**
 * @Description: 颜文字选择器
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-17 22:14:34
 * @LastEditors: xmasuhai <xmasuhai@163.com>
 * @LastEditTime: 2026-10-21 20:06:05
 * @FilePath: src/modules/tags/EmojiSelector.tsx
 */
export const EmojiSelector = defineComponent({
  name: 'EmojiSelector',
  props: {
    modelValue: { type: String, default: '' },
    hasError: { type: Boolean, default: false },
    extraHint: { type: [String, Object] as PropType<string | VNode> },
  },
  emits: ['update:extraHint', 'update:modelValue'],
  setup(_props, _ctx) {
    const selectedMainTopic = ref<EmojiMainTopic>('表情')
    const selectedEmoji = ref('')
    const selectedEmojiHint = ref('')
    const extraHintNodeCompRef = computed<VNode>(() => (
      <>
        <span class="text-22px">{selectedEmoji.value}</span>
        <span class="text-16px animation-rainbow color-[var(--vp-c-brand-next)]">
          {selectedEmojiHint.value}
        </span>
      </>
    ))
    watch([selectedEmoji, selectedEmojiHint], () => {
      _ctx.emit('update:modelValue', selectedEmoji.value)
      _ctx.emit('update:extraHint', extraHintNodeCompRef.value)
    })
    const clearEmoji = () => {
      selectedEmoji.value = ''
      selectedEmojiHint.value = ''
      _ctx.emit('update:modelValue', '')
      _ctx.emit('update:extraHint', '')
    }

    watch(
      () => _props.modelValue,
      (newValue) => {
        if (newValue === '') {
          selectedMainTopic.value = '表情'
          selectedEmoji.value = ''
          selectedEmojiHint.value = ''
        }
      },
    )
    watch(selectedMainTopic, () => {
      clearEmoji()
    })

    return () => (
      <div
        class={cn(
          'min-h-[var(--input-min-height)] max-w-full flex-grow-1',
          'b-1 rounded-[var(--input-radius)] text-14px',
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
