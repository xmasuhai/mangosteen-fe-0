import { ref, computed, defineComponent, type ComputedRef, type PropType, watch } from 'vue'
import { cn } from 'cn'
import { type EmojiMainTopic, emojiTopicList } from '@/const/emojiTopicList.ts'
import { useItemRefs } from '@/hooks/useItemRefs.ts'

/**
 * @Description: 颜文字主题导航
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-18 19:53:33
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 22:41:03
 * @FilePath: src/modules/tags/emoji/EmojiMainTopicNav.tsx
 */
export const EmojiMainTopicNav = defineComponent({
  name: 'EmojiMainTopicNav',
  props: {
    mainTopic: { type: String as PropType<EmojiMainTopic>, default: '表情' },
  },
  emits: ['update:mainTopic'],
  setup(_props, _ctx) {
    const { itemRefs, updateItemRefs } = useItemRefs()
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
        selectMainTopic(newV)
        const topicIndex = navList.value.findIndex((item) => item === newV)
        ;(itemRefs.value?.[topicIndex] as HTMLLIElement)?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'center',
        })
      },
    )

    return () => (
      <nav class="min-h-35px">
        <menu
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
