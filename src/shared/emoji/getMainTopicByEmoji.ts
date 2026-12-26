import { emojiTopicList, type EmojiMainTopic } from '@/const/emojiTopicList'
import { safeEmojiList } from '@/const/safeEmojiList'

// 忽略变体选择符 U+FE0F, 使 "☺" 与 "☺️" 视为同一个 emoji
export const normalizeEmoji = (emoji: string): string => emoji.trim().replaceAll('\u{FE0F}', '')

/**
 * @Description: 根据 emoji 获取主 topic
 * @Author: xmasuhai
 * @Date: 2026-12-26 00:23:20
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-26 16:24:18
 * @FilePath: src/shared/emoji/getMainTopicByEmoji.ts
 */
export const getMainTopicByEmoji = (emoji: string): EmojiMainTopic | '' => {
  const target = normalizeEmoji(emoji)
  const topic =
    safeEmojiList.find((item) =>
      item.emoji_list.some((emojiItem) => normalizeEmoji(emojiItem.unicode) === target),
    )?.topic ?? ''

  if (!topic) {
    return topic
    // throw new Error('emoji not found by getMainTopicByEmoji')
  }

  const mainTopic = emojiTopicList.find((item) =>
    (item.topics as readonly string[]).includes(topic),
  )?.mainTopic

  if (!mainTopic) {
    throw new Error('mainTopic not found by getMainTopicByEmoji')
  }

  return mainTopic
}
