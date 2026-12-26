import { computed, type ComputedRef, type Ref } from 'vue'
import { type EmojiMainTopic, type EmojiSubTopic, emojiTopicList } from '@/const/emojiTopicList.ts'
import { type EmojiItem, safeEmojiList } from '@/const/safeEmojiList.ts'

/**
 * @Description: 获取 emoji 对应的 unicode 列表
 * @Description: 根据选中的主 topic 获取对应的子 topic 列表
 * @Description: 根据子 topic 列表获取对应的 emoji 列表
 * @Author: xmasuhai
 * @Date: 2026-12-26 16:50:51
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-26 17:56:51
 * @FilePath: src/modules/tags/emoji/useEmojiUnicodeList.ts
 */
export const useEmojiUnicodeList = (selectedMainTopic: Ref<EmojiMainTopic>) => {
  const selectedTopicList: ComputedRef<readonly EmojiSubTopic[]> = computed(
    () =>
      emojiTopicList.find((topicItem) => topicItem.mainTopic === selectedMainTopic.value)?.topics ??
      [],
  )
  const selectedFlattedEmojiList: ComputedRef<EmojiItem[]> = computed(() =>
    safeEmojiList
      .filter((item) => selectedTopicList.value.includes(item.topic))
      .flatMap((item) => item.emoji_list),
  )
  const selectedMainTopicEmojiUnicodeList: ComputedRef<string[]> = computed(() =>
    selectedFlattedEmojiList.value.map((item) => item.unicode),
  )

  return {
    selectedTopicList,
    selectedFlattedEmojiList,
    selectedMainTopicEmojiUnicodeList,
  }
}
