import { defineComponent } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { TagForm } from '@/modules/tags/TagForm.tsx'
import { GoBack } from '@/components/nav/GoBack'
import { useRoute } from 'vue-router'

/**
 * @Description: 创建标签页
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 15:53:31
 * @LastEditors: xmasuhai <xmasuhai@163.com>
 * @LastEditTime: 2026-10-17 22:15:56
 * @FilePath: src/views/TagCreateView.tsx
 */
export const TagCreateView = defineComponent({
  name: 'TagCreateView',
  setup(/* _props, _ctx */) {
    const tagKindHash = {
      expenses: '支出',
      incomes: '收入',
    }
    const route = useRoute()
    const titleKind = route.query.kind as keyof typeof tagKindHash
    const titleKindText = tagKindHash[titleKind] ?? ''
    return () => (
      <MainLayout>
        {{
          title: () => `创建${titleKindText}标签`,
          icon: () => <GoBack />,
          default: () => <TagForm mode="create" />,
        }}
      </MainLayout>
    )
  },
})
