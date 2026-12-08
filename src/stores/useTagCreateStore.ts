import { createFormStore } from '@/stores/createFormStore.ts'

const genOriginFormData = () => ({
  kind: 'expenses',
  name: '',
  sign_id: 0,
  sign: '',
})
const genOriginErrors = () => ({ name: [], sign: [] })

/**
 * @Description: 标签创建状态
 * @Author: xmasuhai
 * @Date: 2026-12-08 16:35:53
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-08 21:59:27
 * @FilePath: src/stores/useTagCreateStore.ts
 */
export const useTagCreateStore = createFormStore({
  genInitData: genOriginFormData,
  genInitError: genOriginErrors,
  piniaId: 'tagCreate',
})
