import {
  computed,
  type ComputedRef,
  defineComponent,
  onBeforeUpdate,
  type PropType,
  ref,
  watch,
} from 'vue'
import { cn } from 'cn'
import { type EmojiItem, safeEmojiList } from '@/const/safeEmojiList.ts'
import { type EmojiMainTopic, type EmojiSubTopic, emojiTopicList } from '@/const/emojiTopicList.ts'
import { getUnicodeByEmoji } from '@/shared/emoji/getUnicodeByEmoji.ts'

/**
 * @Description: 颜文字编码列表
 * @Description: 入参 selectedMainTopic: 选中的主题；
 * @Description: 监听入参主题变化，清空本地selectedEmojiUnicode，发布emoji、emojiHint更新事件；
 * @Description: 切换选择颜文字编码，更新本地selectedEmojiUnicode，发布emoji、emojiHint更新事件；
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-18 19:54:04
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-26 15:02:56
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
    const selectedTopicList: ComputedRef<readonly EmojiSubTopic[]> = computed(
      () =>
        emojiTopicList.find((topicItem) => topicItem.mainTopic === _props.selectedMainTopic)
          ?.topics ?? [],
    )
    const selectedFlattedEmojiList: ComputedRef<EmojiItem[]> = computed(() =>
      safeEmojiList
        .filter((item) => selectedTopicList.value.includes(item.topic))
        .flatMap((item) => item.emoji_list),
    )
    const selectedMainTopicEmojiUnicodeList: ComputedRef<string[]> = computed(() =>
      selectedFlattedEmojiList.value.map((item) => item.unicode),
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

    // 存储 DOM 元素的数组
    const itemRefs = ref<HTMLLIElement[] | null[]>([])
    onBeforeUpdate(() => {
      itemRefs.value = []
    })
    const updateItemRefs =
      (index: number): ((ref: HTMLLIElement) => void) =>
      (el: HTMLLIElement) => {
        if (!itemRefs.value) return
        // el 可能是 Element | ComponentPublicInstance | null
        itemRefs.value[index] = el as HTMLLIElement | null
      }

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
        ;(itemRefs.value?.[emojiIndex] as HTMLLIElement)?.scrollIntoView()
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
