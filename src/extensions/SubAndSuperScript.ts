import { Extension } from '@tiptap/core'
import type { Extensions } from '@tiptap/core'
import { Subscript as TiptapSubscript } from '@tiptap/extension-subscript'
import type { SubscriptExtensionOptions as TiptapSubscriptOptions } from '@tiptap/extension-subscript'
import { Superscript as TiptapSuperscript } from '@tiptap/extension-superscript'
import type { SuperscriptExtensionOptions as TiptapSuperscriptOptions } from '@tiptap/extension-superscript'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions, ButtonViewReturn } from '@/types'

export interface SubAndSuperScriptOptions extends GeneralOptions<SubAndSuperScriptOptions> {
  subscript: Partial<TiptapSubscriptOptions> | false
  superscript: Partial<TiptapSuperscriptOptions> | false
}

export const SubAndSuperScript = Extension.create<SubAndSuperScriptOptions>({
  name: 'subAndSuperScript',

  addOptions() {
    return {
      ...this.parent?.(),
      subscript: {},
      superscript: {},
      button: ({ editor, extension, t }) => {
        const subscript = extension.options.subscript
        const superscript = extension.options.superscript

        const subBtn: ButtonViewReturn = {
          component: ActionButton,
          componentProps: {
            action: () => editor.chain().toggleSubscript().focus().run(),
            isActive: () => editor.isActive('subscript') || false,
            disabled: !editor.isEditable || !editor.can().toggleSubscript(),
            icon: 'Subscript' as const,
            tooltip: t('editor.subscript.tooltip'),
          },
        }

        const superBtn: ButtonViewReturn = {
          component: ActionButton,
          componentProps: {
            action: () => editor.chain().toggleSuperscript().focus().run(),
            isActive: () => editor.isActive('superscript') || false,
            disabled: !editor.isEditable || !editor.can().toggleSuperscript(),
            icon: 'Superscript' as const,
            tooltip: t('editor.superscript.tooltip'),
          },
        }

        const items: ButtonViewReturn[] = []
        if (subscript !== false) items.push(subBtn)
        if (superscript !== false) items.push(superBtn)

        return items
      },
    }
  },

  addExtensions() {
    const extensions: Extensions = []

    if (this.options.subscript !== false) {
      extensions.push(TiptapSubscript.configure(this.options.subscript || undefined))
    }

    if (this.options.superscript !== false) {
      extensions.push(TiptapSuperscript.configure(this.options.superscript || undefined))
    }

    return extensions
  },
})

