import { BulletList as TiptapBulletList } from '@tiptap/extension-bullet-list'
import type { BulletListOptions as TiptapBulletListOptions } from '@tiptap/extension-bullet-list'
import ListItem from '@tiptap/extension-list-item'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface BulletListOptions extends TiptapBulletListOptions, GeneralOptions<BulletListOptions> {}

export const BulletList = TiptapBulletList.extend<BulletListOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().toggleBulletList().run(),
          isActive: () => editor.isActive('bulletList') || false,
          disabled: !editor?.isEditable || !editor.can().toggleBulletList(),
          icon: 'BulletList' as const,
          shortcutKeys: ['mod', 'shift', '8'],
          tooltip: t('editor.bulletlist.tooltip'),
        },
      }),
    }
  },

  addExtensions() {
    return [ListItem]
  },
})


