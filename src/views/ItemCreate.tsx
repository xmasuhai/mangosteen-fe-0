import { computed, defineComponent, ref, type ComputedRef } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { SvgIcon } from '@/components/icons/SvgIcon.tsx'
import { SwitchTabs } from '@/components/tab/SwitchTabs.tsx'
import { ItemTab } from '@/components/tab/ItemTab.tsx'
import { InputPad } from '@/modules/items/InputPad.tsx'
import { cn } from 'cn'
import { type ItemTabTag } from '@/modules/items/icon-tag/IconTagList.tsx'
import { IconTagTabContent } from '@/modules/items/icon-tag/IconTagTabContent.tsx'
import type { TabKind } from '@/global'
import { DateTime } from '@/shared/dateTime';

/**
 * @Description: 记一笔
 * @Description: 包含 tab（导航和内容） 和 输入面板
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 16:00:26
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-21 12:08:41
 * @FilePath: src/views/ItemCreate.tsx
 */
export const ItemCreate = defineComponent({
  name: 'ItemCreate',
  setup(/* _props, _ctx */) {
    const kindRef = ref<TabKind>('expenses')
    const selectedTagIdRef = ref<number>()
    const happenedAtRef = ref<string>(new DateTime().format())
    const amountRef = ref<number>(0)
    const formComp = computed(() => [kindRef.value, selectedTagIdRef.value, happenedAtRef.value, amountRef.value])
    const onSubmit = () => {
      console.log('onSubmit_______________________')
      console.log(formComp.value)
      console.log(new Date(happenedAtRef.value).toISOString())
      console.log('_______________________onSubmit')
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

    return () => (
      <MainLayout>
        {{
          title: () => '记一笔',
          icon: () => <SvgIcon name="back-arrow" class="flip-360 size-[24px]" />,
          default: () => (
            <div class="flex h-full flex-col">
              {/* tab 内容只渲染 tabId 等于 kindRef.value 的那一项 */}
              <SwitchTabs v-model:selectedTabId={kindRef.value} class={cn('min-h-0 shrink-1 grow-1')}>
                {itemTabList.value.map((itemTab) => (
                  <ItemTab key={itemTab.tabId} tabId={itemTab.tabId} tabName={itemTab.tabName}>
                    <IconTagTabContent
                      v-model:selectedTagId={selectedTagIdRef.value}
                      currentKind={kindRef.value}
                      kind={itemTab.tabId}
                      tabName={itemTab.tabName}
                    />
                  </ItemTab>
                ))}
              </SwitchTabs>

              <section class="w-full shrink-0 grow-0">
                <InputPad
                  onSubmit={onSubmit}
                  v-model:happenedAt={happenedAtRef.value}
                  v-model:amount={amountRef.value} />
              </section>
            </div>
          ),
        }}
      </MainLayout>
    )
  },
})
