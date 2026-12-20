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
import type { PickedTag, Resources } from '@/global'
import { BarButton } from '@/components/BarButton.tsx'

/**
 * @Description: 记一笔
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 16:00:26
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 21:04:58
 * @FilePath: src/views/ItemCreate.tsx
 */
export const ItemCreate = defineComponent({
  name: 'ItemCreate',
  setup(/* _props, _ctx */) {
    const kindRef = ref('expenses')
    const pageRef = ref(0)
    const perPageRef = ref(0)
    const countRef = ref(0)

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

    const ifHasMore = computed(
      () => (pageRef.value - 1) * perPageRef.value + refExpensesTags.value.length < countRef.value,
    )
    const onLoadMore = async () => {
      const response = await requestApiV1.get<Resources<PickedTag>>('/tags', {
        kind: 'expenses',
        page: pageRef.value + 1,
        ...genGetMockApiSearchParams({ _mock: 'tagIndexExpenses' }, false),
      })
      const { resources, pager } = response.data
      refExpensesTags.value.push(...resources)
      pageRef.value += 1
      perPageRef.value = pager.per_page
      countRef.value = pager.count
      console.log('onLoadMore_______________________')
      console.log('%c 2 --> ifHasMore: ', 'color:#0f0;', ifHasMore.value)
      console.log('_______________________onLoadMore')
    }

    onMounted(async () => {
      const response = await requestApiV1.get<Resources<PickedTag>>('/tags', {
        kind: 'expenses',
        page: 1,
        ...genGetMockApiSearchParams({ _mock: 'tagIndexExpenses' }, false),
      })
      const { resources, pager } = response.data
      refExpensesTags.value = resources
      pageRef.value = pager.page
      perPageRef.value = pager.per_page
      countRef.value = pager.count
      console.log('onMounted_______________________')
      console.log('%c 2 --> ifHasMore: ', 'color:#0f0;', ifHasMore.value)
      console.log('_______________________onMounted')
    })
    onMounted(async () => {
      const response = await requestApiV1.get<{ resources: PickedTag[] }>('/tags', {
        kind: 'incomes',
        ...genGetMockApiSearchParams({ _mock: 'tagIndexIncomes' }, false),
      })
      refIncomeTags.value = response.data.resources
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
          icon: () => <SvgIcon name="back-arrow" class="size-[24px] flip-360" />,
          default: () => (
            <div class="flex h-full flex-col">
              <SwitchTabs v-model:selectedTabId={kindRef.value} class={cn('shrink-1 grow-1')}>
                {itemTabList.value.map((itemTab) => (
                  <ItemTab key={itemTab.tabId} tabId={itemTab.tabId} tabName={itemTab.tabName}>
                    <ul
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
                    </ul>
                    <div class="max-w-[100%] m-t-[.5em] m-b-[1.5em] flex justify-center">
                      <BarButton
                        text={ifHasMore.value ? '加载更多' : '没有更多'}
                        disabled={!ifHasMore.value}
                        onClick={onLoadMore}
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
