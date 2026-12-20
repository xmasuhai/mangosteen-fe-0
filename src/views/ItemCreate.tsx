import { computed, defineComponent, onMounted, ref, watchEffect } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { SvgIcon } from '@/components/icons/SvgIcon.tsx'
import { SwitchTabs } from '@/components/tab/SwitchTabs.tsx'
import { ItemTab } from '@/components/tab/ItemTab.tsx'
import { InputPad } from '@/modules/items/InputPad.tsx'
import { IconTag } from '@/modules/tags/IconTag.tsx'
import { cn } from 'cn'
import { requestApiV1 } from '@/shared/request/HttpClient.ts'
import { genGetMockApiSearchParams } from '@/mock/commonGetMockApiSearchParams.ts'
import type { PickedTag } from '@/global'

/**
 * @Description: 记一笔
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 16:00:26
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 14:54:36
 * @FilePath: src/views/ItemCreate.tsx
 */
export const ItemCreate = defineComponent({
  name: 'ItemCreate',
  setup(/* _props, _ctx */) {
    const kindRef = ref('expenses')
    const currentSelectedTagId = ref<number>()
    const selectTag = (tagId: number) => {
      currentSelectedTagId.value = tagId
    }

    const refExpensesTags = ref<PickedTag[]>([])
    const refIncomeTags = ref<PickedTag[]>([])

    const itemTabList = computed(() => [
      { tabId: 'expenses', tabName: '支出', tagList: refExpensesTags.value },
      { tabId: 'incomes', tabName: '收入', tagList: refIncomeTags.value },
    ])

    onMounted(async () => {
      const response = await requestApiV1.get<{ resources: PickedTag[] }>('/tags', {
        kind: 'expenses',
        ...genGetMockApiSearchParams({ _mock: 'tagIndexExpenses' }, false),
      })
      refExpensesTags.value = response.data.resources
      console.log('ItemCreate expenses_______________________')
      console.log('%c 2 --> response: ', 'color:#0f0;', response)
      console.log('%c 2 --> response.data: ', 'color:#0f0;', response.data)
      console.log('%c 2 --> response.data.resources: ', 'color:#0f0;', response.data.resources)
      console.log('_______________________ItemCreate expenses')
    })
    onMounted(async () => {
      const response = await requestApiV1.get<{ resources: PickedTag[] }>('/tags', {
        kind: 'incomes',
        ...genGetMockApiSearchParams({ _mock: 'tagIndexIncomes' }, false),
      })
      refIncomeTags.value = response.data.resources
      console.log('ItemCreate incomes_______________________')
      console.log('%c 2 --> response: ', 'color:#0f0;', response)
      console.log('%c 2 --> response.data: ', 'color:#0f0;', response.data)
      console.log('%c 2 --> response.data.resources: ', 'color:#0f0;', response.data.resources)
      console.log('_______________________ItemCreate incomes')
    })
    watchEffect(() => {
      if (kindRef.value === 'expenses') {
        currentSelectedTagId.value = refExpensesTags.value?.[0]?.id
      }
      if (kindRef.value === 'incomes') {
        currentSelectedTagId.value = refIncomeTags.value?.[0]?.id
      }
    })

    return () => (
      <MainLayout>
        {{
          title: () => '记一笔',
          icon: () => <SvgIcon name="back-arrow" class="w-2em h-2em" />,
          default: () => (
            <div class="flex h-full flex-col">
              <SwitchTabs v-model:selectedTabId={kindRef.value} class={cn('shrink-1 grow-1')}>
                {itemTabList.value.map((itemTab) => (
                  <ItemTab
                    is="ul"
                    key={itemTab.tabId}
                    tabId={itemTab.tabId}
                    tabName={itemTab.tabName}
                    class={cn(
                      'grid place-items-center justify-center grid-cols-[repeat(auto-fill,3em)]',
                      'py-1em px-.5em gap-x-[2em] gap-y-[1em]',
                    )}>
                    <IconTag tagId="add" tagName="新增">
                      <SvgIcon name="add" class="size-[24px] fill-[var(--main)]" />
                    </IconTag>
                    {itemTab.tagList.map((tag, index) => (
                      <IconTag
                        key={`${tag.name}_${tag.id}_${index}`}
                        selectedTagId={currentSelectedTagId.value}
                        tagId={tag.id}
                        tagName={tag.name}
                        tagSign={tag.sign}
                        onClick={() => selectTag(tag.id)}
                      />
                    ))}
                  </ItemTab>
                ))}
              </SwitchTabs>

              <section class="w-full shrink-0 grow-0">
                <InputPad />
              </section>
            </div>
          ),
        }}
      </MainLayout>
    )
  },
})
