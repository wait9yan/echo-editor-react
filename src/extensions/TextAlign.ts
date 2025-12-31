import { TextAlign as TiptapTextAlign } from '@tiptap/extension-text-align'
import type { TextAlignOptions as TiptapTextAlignOptions } from '@tiptap/extension-text-align'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface TextAlignOptions extends TiptapTextAlignOptions, GeneralOptions<TextAlignOptions> {}

export const TextAlign = TiptapTextAlign.extend<TextAlignOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      types: ['heading', 'paragraph'],
      button: ({ editor, t }) => [
        {
          component: ActionButton,
          componentProps: {
            action: () => editor?.chain().focus().setTextAlign('left').run(),
            isActive: () => editor.isActive({ textAlign: 'left' }) || false,
            disabled: !editor?.isEditable,
            icon: 'AlignLeft' as const,
            tooltip: t('editor.textalign.left.tooltip'),
          },
        },
        {
          component: ActionButton,
          componentProps: {
            action: () => editor?.chain().focus().setTextAlign('center').run(),
            isActive: () => editor.isActive({ textAlign: 'center' }) || false,
            disabled: !editor?.isEditable,
            icon: 'AlignCenter' as const,
            tooltip: t('editor.textalign.center.tooltip'),
          },
        },
        {
          component: ActionButton,
          componentProps: {
            action: () => editor?.chain().focus().setTextAlign('right').run(),
            isActive: () => editor.isActive({ textAlign: 'right' }) || false,
            disabled: !editor?.isEditable,
            icon: 'AlignRight' as const,
            tooltip: t('editor.textalign.right.tooltip'),
          },
        },
        {
          component: ActionButton,
          componentProps: {
            action: () => editor?.chain().focus().setTextAlign('justify').run(),
            isActive: () => editor.isActive({ textAlign: 'justify' }) || false,
            disabled: !editor?.isEditable,
            icon: 'AlignJustify' as const,
            tooltip: t('editor.textalign.justify.tooltip'),
          },
        },
      ],
    }
  },
})


