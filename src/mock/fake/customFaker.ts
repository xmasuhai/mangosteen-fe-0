import { base, zh_CN, en, Faker } from '@faker-js/faker'

/**
 * @Description: 自定义配置faker
 * @Author: xmasuhai
 * @Date: 2026-11-03 14:28:40
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 20:50:32
 * @FilePath: src/mock/fake/customFaker.ts
 */
export const customFaker = new Faker({
  locale: [zh_CN, en, base],
})
