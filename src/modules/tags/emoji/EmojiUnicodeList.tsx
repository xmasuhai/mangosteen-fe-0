import { computed, type ComputedRef, defineComponent, type PropType, ref, toRef, watch } from 'vue'
import { cn } from 'cn'
import { type EmojiMainTopic } from '@/const/emojiTopicList.ts'
import { getUnicodeByEmoji } from '@/shared/emoji/getUnicodeByEmoji.ts'
import { useItemRefs } from '@/hooks/useItemRefs.ts'
import { useEmojiUnicodeList } from '@/modules/tags/emoji/useEmojiUnicodeList.ts'

/**
 * @Description: 颜文字编码列表
 * @Description: 监听入参 emoji 变化，更新/清空 本地 emoji，发布emoji、emojiHint更新事件；
 * @Description: 切换选择颜文字编码，更新本地 emoji，发布emoji、emojiHint更新事件；
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-18 19:54:04
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 22:37:48
 * @FilePath: src/modules/tags/emoji/EmojiUnicodeList.tsx
 */
export const EmojiUnicodeList = defineComponent({
  name: 'EmojiUnicodeList',
  props: {
    emoji: { type: String as PropType<string>, default: '' },
    emojiHint: { type: String as PropType<string>, default: '' },
    selectedMainTopic: { type: String as PropType<EmojiMainTopic>, default: '表情' },
  },
  emits: ['update:emoji', 'update:emojiHint', 'update:selectedMainTopic'],
  setup(_props, _ctx) {
    const { selectedFlattedEmojiList, selectedMainTopicEmojiUnicodeList } = useEmojiUnicodeList(
      toRef(_props, 'selectedMainTopic'),
    )

    const emoji = ref(_props.emoji ?? '')
    const emojiHint: ComputedRef<string> = computed(
      () =>
        selectedFlattedEmojiList.value?.find((emojiItem) => emojiItem.unicode === emoji.value)
          ?.hint ?? '',
    )

    const switchEmojiUnicode = (unicode: string) => {
      emoji.value = unicode
      _ctx.emit('update:emoji', emoji.value)
      _ctx.emit('update:emojiHint', emojiHint.value)
    }

    const { itemRefs, updateItemRefs } = useItemRefs()

    watch(
      () => _props.emoji,
      (newV) => {
        if (newV === '') {
          emoji.value = ''
          _ctx.emit('update:emoji', '')
          _ctx.emit('update:emojiHint', '')
          _ctx.emit('update:selectedMainTopic', '表情')
          return
        }
        switchEmojiUnicode(getUnicodeByEmoji(newV))
        const emojiIndex = selectedMainTopicEmojiUnicodeList.value.findIndex(
          (item) => item === newV,
        )
        ;(itemRefs.value?.[emojiIndex] as HTMLLIElement)?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })
      },
    )

    const fitScreenHeight = computed(() => {
      const height = window.innerHeight
      return height <= 844 ? 'h-[calc(1.65em_*_9)]' : 'h-[calc(1.65em_*_12)]'
    })

    return () => (
      <ol
        class={cn(
          'scrollbar-hide overflow-auto',
          fitScreenHeight.value,
          'grid place-items-center',
          'grid-cols-[repeat(auto-fit,minmax(10%,1fr))] grid-rows-[repeat(auto-fill,1.65em)]',
          'px-.5em pt-[.75em] pb-[.5em]',
          'text-22px line-height-1.5em',
        )}>
        {selectedMainTopicEmojiUnicodeList.value.map((unicode, index) => (
          <li
            key={`${index}_${unicode}`}
            ref={(el) => updateItemRefs(index)(el as HTMLLIElement)}
            onClick={() => switchEmojiUnicode(unicode)}
            class={cn(
              'w-10% b-1 b-transparent shrink-0 grow-0 text-center',
              'flex items-center justify-center',
              unicode === emoji.value &&
                'jello w-35px outline-1px rounded-[var(--input-radius)] bg-blue-300 outline-[var(--main)] outline-solid',
            )}>
            {unicode}
          </li>
        ))}
      </ol>
    )
  },
})
