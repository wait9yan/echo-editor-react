import { Blockquote as TiptapBlockquote } from '@tiptap/extension-blockquote'
import type { BlockquoteOptions as TiptapBlockquoteOptions } from '@tiptap/extension-blockquote'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface BlockquoteOptions extends TiptapBlockquoteOptions, GeneralOptions<BlockquoteOptions> {}

export const Blockquote = TiptapBlockquote.extend<BlockquoteOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      HTMLAttributes: {
        class: 'blockquote',
      },
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().toggleBlockquote().run(),
          isActive: () => editor.isActive('blockquote') || false,
          disabled: !editor?.isEditable || !editor.can().toggleBlockquote(),
          icon: 'Blockquote' as const,
          shortcutKeys: ['mod', 'shift', 'B'],
          tooltip: t('editor.blockquote.tooltip'),
        },
      }),
    }
  },
})


