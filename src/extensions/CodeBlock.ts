import { CodeBlock as TiptapCodeBlock } from '@tiptap/extension-code-block'
import type { CodeBlockOptions as TiptapCodeBlockOptions } from '@tiptap/extension-code-block'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface CodeBlockOptions extends TiptapCodeBlockOptions, GeneralOptions<CodeBlockOptions> {}

export const CodeBlock = TiptapCodeBlock.extend<CodeBlockOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().toggleCodeBlock().run(),
          isActive: () => editor.isActive('codeBlock') || false,
          disabled: !editor?.isEditable || !editor.can().toggleCodeBlock(),
          icon: 'Code' as const,
          tooltip: t('editor.codeblock.tooltip'),
        },
      }),
    }
  },
})

