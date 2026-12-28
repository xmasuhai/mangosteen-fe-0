import { emojiTopicList, type EmojiMainTopic } from '@/const/emojiTopicList.ts'
import { safeEmojiList, type EmojiTopic } from '@/const/safeEmojiList.ts'

type EmojiItem = {
  id: number
  emoji: string
  emojiUnicode: string
  hint: string
  topic: EmojiTopic['topic']
  mainTopic: EmojiMainTopic
}

export const getEmojiById = (id: number): EmojiItem => {
  // id 取模 1665 不大于 1665
  id = id <= 1665 ? id : id % 1665

  const emojiItem = safeEmojiList.find((item) =>
    item.emoji_list.find((emoji) => emoji.index === id),
  )
  if (!emojiItem) {
    throw new Error(`emoji not found by getEmojiById, id: ${id}`)
  }
  const emoji = emojiItem?.emoji_list.find((emoji) => emoji.index === id)?.emoji ?? ''
  const emojiUnicode = emojiItem?.emoji_list.find((emoji) => emoji.index === id)?.unicode ?? ''
  const hint = emojiItem?.emoji_list.find((emoji) => emoji.index === id)?.hint ?? ''
  const topic = emojiItem?.topic
  const mainTopic = emojiTopicList.find((item) =>
    (item.topics as readonly string[]).includes(topic),
  )?.mainTopic
  if (!mainTopic) {
    throw new Error('mainTopic not found by getEmojiById')
  }

  return {
    id,
    emoji,
    emojiUnicode,
    hint,
    topic,
    mainTopic,
  }
}
