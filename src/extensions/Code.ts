import { Code as TiptapCode } from '@tiptap/extension-code'
import type { CodeOptions as TiptapCodeOptions } from '@tiptap/extension-code'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface CodeOptions extends TiptapCodeOptions, GeneralOptions<CodeOptions> {}

export const Code = TiptapCode.extend<CodeOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().toggleCode().run(),
          isActive: () => editor.isActive('code') || false,
          disabled: !editor?.isEditable || !editor.can().toggleCode(),
          icon: 'Code' as const,
          shortcutKeys: ['mod', 'E'],
          tooltip: t('editor.code.tooltip'),
        },
      }),
    }
  },
})


