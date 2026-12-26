import { safeEmojiList } from '@/const/safeEmojiList'
import { normalizeEmoji } from '@/shared/emoji/getMainTopicByEmoji'

// 模块加载时建立一次索引, 之后按 emoji 直接命中, 无需再按主题筛选
const emojiUnicodeMap: ReadonlyMap<string, string> = new Map(
  safeEmojiList.flatMap((item) =>
    item.emoji_list.map(({ emoji, unicode }) => [normalizeEmoji(emoji), unicode] as const),
  ),
)

/**
 * @Description: 根据 emoji 查找对应的 unicode, 找不到时返回空字符串
 * @Author: xmasuhai
 * @Date: 2026-12-26 00:23:20
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-26 16:24:50
 * @FilePath: src/shared/emoji/getUnicodeByEmoji.ts
 */
export const getUnicodeByEmoji = (emoji: string): string =>
  emojiUnicodeMap.get(normalizeEmoji(emoji)) ?? ''
