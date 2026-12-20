import { computed, defineComponent, ref, watchEffect } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { SvgIcon } from '@/components/icons/SvgIcon.tsx'
import { SwitchTabs } from '@/components/tab/SwitchTabs.tsx'
import { ItemTab } from '@/components/tab/ItemTab.tsx'
import { InputPad } from '@/modules/items/InputPad.tsx'
import { IconTag } from '@/modules/items/IconTag.tsx'
import { cn } from 'cn'
import { requestApiV1 } from '@/shared/request/HttpClient.ts'
import { genGetMockApiSearchParams } from '@/mock/commonGetMockApiSearchParams.ts'
import type { PickedTag, Resources } from '@/global'
import { BarButton } from '@/components/BarButton.tsx'
import { useTags } from '@/modules/items/useTags.ts'

/**
 * @Description: 记一笔
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 16:00:26
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 22:03:06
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

    const {
      tags: expensesTags,
      fetchTag: fetchExpensesTag,
      ifHasMore: ifHasMoreExpensesTag,
    } = useTags((page) =>
      requestApiV1.get<Resources<PickedTag>>('/tags', {
        kind: 'expenses',
        page: page + 1,
        ...genGetMockApiSearchParams({ _mock: 'tagIndexExpenses' }, false),
      }),
    )

    const {
      tags: incomesTags,
      fetchTag: fetchIncomesTag,
      ifHasMore: ifHasMoreIncomesTag,
    } = useTags((page) =>
      requestApiV1.get<Resources<PickedTag>>('/tags', {
        kind: 'incomes',
        page: page + 1,
        ...genGetMockApiSearchParams({ _mock: 'tagIndexIncomes' }, false),
      }),
    )

    const itemTabList = computed(() => [
      {
        tabId: 'expenses',
        tabName: '支出',
        tagList: expensesTags.value,
        fetcher: fetchExpensesTag,
        ifHasMore: ifHasMoreExpensesTag,
      },
      {
        tabId: 'incomes',
        tabName: '收入',
        tagList: incomesTags.value,
        fetcher: fetchIncomesTag,
        ifHasMore: ifHasMoreIncomesTag,
      },
    ])

    watchEffect(() => {
      if (kindRef.value === 'expenses') {
        currentSelectedTagId.value = expensesTags.value?.[0]?.id
      }
      if (kindRef.value === 'incomes') {
        currentSelectedTagId.value = incomesTags.value?.[0]?.id
      }
    })

    return () => (
      <MainLayout>
        {{
          title: () => '记一笔',
          icon: () => <SvgIcon name="back-arrow" class="flip-360 size-[24px]" />,
          default: () => (
            <div class="flex h-full flex-col">
              <SwitchTabs v-model:selectedTabId={kindRef.value} class={cn('shrink-1 grow-1')}>
                {itemTabList.value.map((itemTab) => (
                  <ItemTab key={itemTab.tabId} tabId={itemTab.tabId} tabName={itemTab.tabName}>
                    <ul
                      class={cn(
                        'grid grid-cols-[repeat(auto-fill,3em)] place-items-center justify-center',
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
                    </ul>
                    <div class="m-t-[.5em] m-b-[1.5em] flex max-w-[100%] justify-center">
                      <BarButton
                        text={itemTab.ifHasMore.value ? '加载更多' : '没有更多'}
                        disabled={!itemTab.ifHasMore.value}
                        onClick={itemTab.fetcher}
                        class="m-x-[2em] w-[8em]"
                      />
                    </div>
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
