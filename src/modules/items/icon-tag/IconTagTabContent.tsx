import { defineComponent, type PropType, useModel } from 'vue'
import { IconTagList, type ItemTabTag } from '@/modules/items/icon-tag/IconTagList.tsx'
import { BarButton } from '@/components/BarButton.tsx'

/**
 * @Description: 图标Tab内容组件
 * @Description: 包含 图标列表 和 加载更多按钮
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-20 22:50:25
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-21 10:31:47
 * @FilePath: src/modules/items/icon-tag/IconTagTabContent.tsx
 */
export const IconTagTabContent = defineComponent({
  name: 'IconTagTabContent',
  props: {
    itemTab: { type: Object as PropType<ItemTabTag>, required: true },
    selectedTagId: { type: Number as PropType<number> },
  },
  emits: ['update:selectedTagId'],
  setup(_props, _ctx) {
    const selectedTagId = useModel(_props, 'selectedTagId')

    return () => (
      <>
        <IconTagList v-model:selectedTagId={selectedTagId.value} itemTab={_props.itemTab} />
        <div class="m-t-[.5em] m-b-[1.5em] flex max-w-[100%] justify-center">
          <BarButton
            text={_props.itemTab.ifHasMore.value ? '加载更多' : '没有更多'}
            disabled={!_props.itemTab.ifHasMore.value}
            onClick={_props.itemTab.fetcher}
            class="m-x-[2em] w-[8em]"
          />
        </div>
      </>
    )
  },
})
