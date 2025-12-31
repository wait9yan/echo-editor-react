import { Italic as TiptapItalic } from '@tiptap/extension-italic'
import type { ItalicOptions as TiptapItalicOptions } from '@tiptap/extension-italic'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface ItalicOptions extends TiptapItalicOptions, GeneralOptions<ItalicOptions> {}

export const Italic = TiptapItalic.extend<ItalicOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().toggleItalic().run(),
          isActive: () => editor.isActive('italic') || false,
          disabled: !editor?.isEditable || !editor.can().toggleItalic(),
          icon: 'Italic' as const,
          shortcutKeys: ['mod', 'I'],
          tooltip: t('editor.italic.tooltip'),
        },
      }),
    }
  },
})


