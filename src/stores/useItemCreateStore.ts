import { DateTime } from '@/shared/dateTime'
import { createFormStore } from './createFormStore'
import type { ItemParams } from '@/global'

const genOriginFormData = () =>
  ({
    kind: 'expenses',
    happened_at: new DateTime().format(),
    tag_ids: [1],
    amount: 0, // 单位：分
    // note: '',
  }) as ItemParams
const genOriginErrors = () => ({ happened_at: [], amount: [], tag_ids: [] })

export const useItemCreateStore = createFormStore({
  genInitData: genOriginFormData,
  genInitError: genOriginErrors,
  piniaId: 'itemCreate',
  ifEmitErrorHint: true,
})
