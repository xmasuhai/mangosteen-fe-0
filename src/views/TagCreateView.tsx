import { defineComponent, type PropType } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { TagForm } from '@/modules/tags/TagForm.tsx'
import { GoBack } from '@/components/nav/GoBack'
import type { TabKind } from '@/global'

/**
 * @Description: 创建标签页
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 15:53:31
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-25 23:09:09
 * @FilePath: src/views/TagCreateView.tsx
 */
export const TagCreateView = defineComponent({
  name: 'TagCreateView',
  props: {
    // 通过路由表传参 props: useTagKindQueryToTextProps 获取
    tagKindText: { type: String as PropType<TabKind>, required: true },
  },
  setup(_props, _ctx) {
    return () => (
      <MainLayout>
        {{
          title: () => `创建${_props.tagKindText}标签`,
          icon: () => <GoBack ifReturnToPath={false} />,
          default: () => <TagForm mode="create" />,
        }}
      </MainLayout>
    )
  },
})
