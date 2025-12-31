import { Bold as TiptapBold } from '@tiptap/extension-bold'
import type { BoldOptions as TiptapBoldOptions } from '@tiptap/extension-bold'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface BoldOptions extends TiptapBoldOptions, GeneralOptions<BoldOptions> {}

export const Bold = TiptapBold.extend<BoldOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().toggleBold().run(),
          isActive: () => editor.isActive('bold') || false,
          disabled: !editor?.isEditable || !editor.can().toggleBold(),
          icon: 'Bold' as const,
          shortcutKeys: ['mod', 'B'],
          tooltip: t('editor.bold.tooltip'),
        },
      }),
    }
  },
})


