import { createFormStore } from '@/stores/createFormStore.ts'
import type { TagParams } from '@/global'

const genOriginFormData = () =>
  ({
    id: 0,
    kind: 'expenses',
    name: '',
    sign_id: 0,
    sign: '',
  }) as Partial<TagParams>
const genOriginErrors = () => ({ name: [], sign: [] })

/**
 * @Description: 标签编辑状态
 * @Author: xmasuhai
 * @Date: 2026-12-08 16:36:12
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-26 20:20:07
 * @FilePath: src/stores/useTagEditStore.ts
 */
export const useTagEditStore = createFormStore({
  genInitData: genOriginFormData,
  genInitError: genOriginErrors,
  piniaId: 'tagEdit',
})
