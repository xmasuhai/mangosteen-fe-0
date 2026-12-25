import { defineComponent, type PropType } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { TagForm } from '@/modules/tags/TagForm.tsx'
import { GoBack } from '@/components/nav/GoBack'
import { useRoute } from 'vue-router'
import type { TabKind } from '@/global'

/**
 * @Description: 标签详情编辑页
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 15:54:11
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 23:09:05
 * @FilePath: src/views/TagEditView.tsx
 */
export const TagEditView = defineComponent({
  name: 'TagEditView',
  props: {
    // 通过路由表传参 props: useTagKindQueryToTextProps 获取
    tagKindText: { type: String as PropType<TabKind>, required: true },
  },
  setup(_props, _ctx) {
    const route = useRoute()
    const tagId = parseInt(route.params.id!.toString())
    if (!tagId || Number.isNaN(tagId)) {
      return <div>标签不存在</div>
    }
    return () => (
      <MainLayout>
        {{
          title: () => `编辑${_props.tagKindText}标签`,
          icon: () => <GoBack ifReturnToPath={false} />,
          default: () => <TagForm mode="edit" tagId={tagId} />,
        }}
      </MainLayout>
    )
  },
})
