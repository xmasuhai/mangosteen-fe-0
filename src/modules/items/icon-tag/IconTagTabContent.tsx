import { computed, defineComponent, type PropType, useModel, watchEffect } from 'vue'
import { IconTagList } from '@/modules/items/icon-tag/IconTagList.tsx'
import { BarButton } from '@/components/BarButton.tsx'
import type { TagParams, Resources, TabKind } from '@/global'
import { useTags } from '@/modules/items/useTags.ts'
import { requestApiV1 } from '@/shared/request/HttpClient.ts'
import { genGetMockApiSearchParams } from '@/mock/commonGetMockApiSearchParams.ts'

/**
 * @Description: 图标Tab内容组件
 * @Description: 包含 图标列表 和 加载更多按钮
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-20 22:50:25
 * @LastEditors: xmasuhai
 * @LastEditTime: 2027-01-02 16:45:27
 * @FilePath: src/modules/items/icon-tag/IconTagTabContent.tsx
 */
export const IconTagTabContent = defineComponent({
  name: 'IconTagTabContent',
  props: {
    kind: { type: String as PropType<TabKind>, required: true, default: 'expenses' },
    currentKind: { type: String as PropType<TabKind>, required: true, default: 'expenses' },
    tabName: { type: String as PropType<string>, required: true, default: '支出' },
    selectedTagId: { type: Number as PropType<number> },
  },
  emits: ['update:selectedTagId'],
  setup(_props, _ctx) {
    const selectedTagId = useModel(_props, 'selectedTagId')

    const { tags, fetchTag, ifHasMore } = useTags((page) =>
      requestApiV1.get<Resources<TagParams>>('/tags', {
        kind: _props.kind,
        page: page + 1,
        ...genGetMockApiSearchParams({ /* _mock: 'tagIndex', */ mock: 'yes' }, true),
      }),
    )

    const itemTab = computed(() => ({
      tabId: _props.kind,
      tabName: _props.tabName,
      tagList: tags.value,
      fetcher: fetchTag,
      ifHasMore: ifHasMore,
    }))

    watchEffect(() => {
      if (_props.currentKind !== _props.kind) {
        return
      }
      _ctx.emit('update:selectedTagId', tags.value?.[0]?.id)
    })

    return () => (
      <>
        <IconTagList
          kind={_props.kind}
          v-model:selectedTagId={selectedTagId.value}
          itemTab={itemTab.value}
        />
        <div class="m-t-[.5em] m-b-[1.5em] flex max-w-[100%] justify-center">
          <BarButton
            text={ifHasMore.value ? '加载更多' : '没有更多'}
            disabled={!ifHasMore.value}
            onClick={fetchTag}
            class="m-x-[2em] w-[8em]"
          />
        </div>
      </>
    )
  },
})
