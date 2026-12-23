import { defineComponent } from 'vue'
import { MainLayout } from '@/components/layout/MainLayout.tsx'
import { TagForm } from '@/modules/tags/TagForm.tsx'
import { GoBack } from '@/components/nav/GoBack'

/**
 * @Description: 标签详情编辑页
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-14 15:54:11
 * @LastEditors: xmasuhai <xmasuhai@163.com>
 * @LastEditTime: 2026-10-19 21:50:25
 * @FilePath: src/views/TagEditView.tsx
 */
export const TagEditView = defineComponent({
  name: 'TagEditView',
  setup(/* _props, _ctx */) {
    return () => (
      <MainLayout>
        {{
          title: () => '编辑标签',
          icon: () => <GoBack />,
          default: () => <TagForm mode="edit" />,
        }}
      </MainLayout>
    )
  },
})
