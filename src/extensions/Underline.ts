import { Underline as TiptapUnderline } from '@tiptap/extension-underline'
import type { UnderlineOptions as TiptapUnderlineOptions } from '@tiptap/extension-underline'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface UnderlineOptions extends TiptapUnderlineOptions, GeneralOptions<UnderlineOptions> {}

export const Underline = TiptapUnderline.extend<UnderlineOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().toggleUnderline().run(),
          isActive: () => editor.isActive('underline') || false,
          disabled: !editor?.isEditable || !editor.can().toggleUnderline(),
          icon: 'Underline' as const,
          shortcutKeys: ['mod', 'U'],
          tooltip: t('editor.underline.tooltip'),
        },
      }),
    }
  },
})


