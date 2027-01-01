import { computed, defineComponent, toRaw, type ComputedRef, onMounted } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { SwitchTabs } from '@/components/tab/SwitchTabs.tsx'
import { ItemTab } from '@/components/tab/ItemTab.tsx'
import { InputPad } from '@/modules/items/InputPad.tsx'
import { cn } from 'cn'
import { type ItemTabTag } from '@/modules/items/icon-tag/IconTagList.tsx'
import { IconTagTabContent } from '@/modules/items/icon-tag/IconTagTabContent.tsx'
import type { Item, ItemParams, Resource, ResourceError } from '@/global'
import { requestApiV1 } from '@/shared/request/HttpClient'
import type { FormErrorsType, FormRules } from '@/shared/validator/formValidateTypes'
import { hasError } from '@/shared/validator/formValidateTools'
import { useRouter } from 'vue-router'
import type { AxiosError } from 'axios'
import { useEventWithCompLifeCycle } from '@/hooks/useEventWithCompLifeCycle'
import { errorResponseListener } from '@/shared/request/errorResponseListener'
import { globalHintHandler } from '@/shared/events/genNotifier'
import { genGetMockApiSearchParams } from '@/mock/commonGetMockApiSearchParams'
import { responseErrorHandler } from '@/shared/request/responseErrorHandler'
import { useItemCreateStore } from '@/stores/useItemCreateStore.ts'
import { GoBack } from '@/components/nav/GoBack.tsx'
import { showToast } from 'vant'

/**
 * @Description: 记一笔
 * @Description: 包含 tab（导航和内容） 和 输入面板
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 16:00:26
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-01 22:57:48
 * @FilePath: src/views/ItemCreate.tsx
 */
export const ItemCreate = defineComponent({
  name: 'ItemCreate',
  setup(_props, _ctx) {
    const router = useRouter()
    const { emit } = useEventWithCompLifeCycle('error', errorResponseListener)
    const { emit: emitSuccess } = useEventWithCompLifeCycle('success', () =>
      globalHintHandler({ type: 'success', message: '记账成功' }),
    )
    useEventWithCompLifeCycle('form-error-hint', errorResponseListener)

    const { formData, errorHash: errors, setError, revalidateFormItems } = useItemCreateStore()

    const formRules = [
      { key: 'amount', type: 'range', min: 0, minInclude: false, message: '金额不能小于0' },
    ] satisfies FormRules<typeof formData>

    type PostItemError = ResourceError<FormErrorsType<ItemParams>>

    const onError = (error?: AxiosError<PostItemError>) => {
      if (error?.response?.data?.errors) {
        const errorHandler = () => {
          emit({
            message:
              Object.values(error?.response?.data?.errors ?? []).join('\n') ?? '参数验证失败',
          })
        }
        void responseErrorHandler({
          error,
          setError,
          errorHandler,
        })
      }
      throw error
    }

    const onSubmit = async () => {
      revalidateFormItems(toRaw(formData), formRules, errors)
      if (hasError(errors)) {
        return
      }
      await requestApiV1
        .post<Resource<Item>>('/items', toRaw(formData), {
          params: genGetMockApiSearchParams(
            {/* mock: 'yes', _mock: 'itemCreate', error: 422 */},
            false,
          ),
        })
        .catch(onError)
      emitSuccess({ type: 'success', message: '记账成功' })
      void router.push('/items')
    }

    type PickedItemTabTag = Pick<ItemTabTag, 'tabId' | 'tabName'>
    /** 将标签列表请求数据缓存到计算属性中 */
    const itemTabList: ComputedRef<PickedItemTabTag[]> = computed(
      () =>
        [
          {
            tabId: 'expenses',
            tabName: '支出',
          },
          {
            tabId: 'incomes',
            tabName: '收入',
          },
        ] satisfies PickedItemTabTag[],
    )

    onMounted(() => {
      showToast({ message: '记账时长按即可进行编辑', icon: 'good-job-o' })
    })

    return () => (
      <MainLayout>
        {{
          title: () => '记一笔',
          icon: () => <GoBack />,
          default: () => (
            <div class="flex h-full flex-col">
              {/* tab 内容只渲染 tabId 等于 kindRef.value 的那一项 */}
              <SwitchTabs
                v-model:selectedTabId={formData.kind}
                class={cn('min-h-0 shrink-1 grow-1')}>
                {itemTabList.value.map((itemTab) => (
                  <ItemTab key={itemTab.tabId} tabId={itemTab.tabId} tabName={itemTab.tabName}>
                    <IconTagTabContent
                      v-model:selectedTagId={formData.tag_ids[0]}
                      currentKind={formData.kind}
                      kind={itemTab.tabId}
                      tabName={itemTab.tabName}
                    />
                  </ItemTab>
                ))}
              </SwitchTabs>

              {/* { JSON.stringify(formData)} */}

              <section class="w-full shrink-0 grow-0">
                <InputPad
                  onSubmit={onSubmit}
                  v-model:happenedAt={formData.happened_at}
                  v-model:amount={formData.amount}
                />
              </section>
            </div>
          ),
        }}
      </MainLayout>
    )
  },
})
