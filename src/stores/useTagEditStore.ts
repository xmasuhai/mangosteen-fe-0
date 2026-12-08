import { createFormStore } from '@/stores/createFormStore.ts'

const genOriginFormData = () => ({
  id: 0,
  kind: 'expenses',
  name: '',
  sign_id: 0,
  sign: '',
})
const genOriginErrors = () => ({ name: [], sign: [] })

/**
 * @Description: 标签编辑状态
 * @Author: xmasuhai
 * @Date: 2026-12-08 16:36:12
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-08 21:59:44
 * @FilePath: src/stores/useTagEditStore.ts
 */
export const useTagEditStore = createFormStore({
  genInitData: genOriginFormData,
  genInitError: genOriginErrors,
  piniaId: 'tagEdit',
})
