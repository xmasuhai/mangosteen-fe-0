import {
  ref,
  computed,
  defineComponent,
  type ComputedRef,
  type PropType,
  watch,
  useTemplateRef,
  onBeforeUpdate,
} from 'vue'
import { cn } from 'cn'
import { type EmojiMainTopic, emojiTopicList } from '@/const/emojiTopicList.ts'

/**
 * @Description: 颜文字主题导航
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-18 19:53:33
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-26 14:36:09
 * @FilePath: src/modules/tags/emoji/EmojiMainTopicNav.tsx
 */
export const EmojiMainTopicNav = defineComponent({
  name: 'EmojiMainTopicNav',
  props: {
    mainTopic: { type: String as PropType<EmojiMainTopic>, default: '表情' },
  },
  emits: ['update:mainTopic'],
  setup(_props, _ctx) {
    const navListRef = useTemplateRef<HTMLMenuElement>('navListRef')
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

    const navList: ComputedRef<EmojiMainTopic[]> = computed(() =>
      emojiTopicList.map((topicItem) => topicItem.mainTopic),
    )

    const selectedMainTopic = ref<EmojiMainTopic>(_props.mainTopic ?? navList.value?.[0])
    const selectMainTopic = (topic: EmojiMainTopic) => {
      _ctx.emit('update:mainTopic', topic)
      selectedMainTopic.value = topic
    }

    watch(
      () => _props.mainTopic,
      (newV) => {
        if (!newV) {
          return
        }
        selectedMainTopic.value = newV
        const topicIndex = navList.value.findIndex((item) => item === newV)
        selectMainTopic(newV)
        if (!navListRef.value) {
          return
        }
        ;(itemRefs.value?.[topicIndex] as HTMLLIElement)?.scrollIntoView()
      },
    )

    return () => (
      <nav class="min-h-35px">
        <menu
          ref="navListRef"
          class={cn(
            'mx-1em scrollbar-hide flex flex-nowrap overflow-auto py-0',
            '[&>li.selected]:(text-[var(--emoji-nav-text-selected)] font-bold)',
          )}>
          {navList.value.map((item, index) => (
            <li
              key={`${index}_${item}`}
              ref={(el) => updateItemRefs(index)(el as HTMLLIElement)}
              onClick={() => selectMainTopic(item)}
              class={cn(
                'p-.5em inline-block shrink-0 whitespace-nowrap text-[var(--emoji-nav-text)]',
                item === selectedMainTopic.value ? 'selected' : '',
              )}>
              {item}
            </li>
          ))}
        </menu>
      </nav>
    )
  },
})
