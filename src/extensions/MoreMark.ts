import { Extension } from '@tiptap/core'
import type { Extensions } from '@tiptap/core'
import { Subscript as TiptapSubscript } from '@tiptap/extension-subscript'
import type { SubscriptExtensionOptions as TiptapSubscriptOptions } from '@tiptap/extension-subscript'
import { Superscript as TiptapSuperscript } from '@tiptap/extension-superscript'
import type { SuperscriptExtensionOptions as TiptapSuperscriptOptions } from '@tiptap/extension-superscript'
import { ActionDropdownButton, type DropdownItem } from '@/components/ActionDropdownButton'
import type { GeneralOptions } from '@/types'
import { hasExtension } from '@/utils'

export interface MoreMarkOptions extends GeneralOptions<MoreMarkOptions> {
  subscript: Partial<TiptapSubscriptOptions> | false
  superscript: Partial<TiptapSuperscriptOptions> | false
}

export const MoreMark = Extension.create<MoreMarkOptions>({
  name: 'moreMark',

  addOptions() {
    return {
      ...this.parent?.(),
      subscript: {},
      superscript: {},
      button: ({ editor, extension, t }) => {
        const subscript = extension.options.subscript
        const superscript = extension.options.superscript

        const items: DropdownItem[] = []

        if (subscript !== false) {
          items.push({
            title: t('editor.subscript.tooltip'),
            icon: 'Subscript' as const,
            action: () => editor.chain().toggleSubscript().focus().run(),
            isActive: () => editor.isActive('subscript') || false,
            disabled: !editor.isEditable || !editor.can().toggleSubscript(),
            shortcutKeys: ['mod', '.'],
          })
        }

        if (superscript !== false) {
          items.push({
            title: t('editor.superscript.tooltip'),
            icon: 'Superscript' as const,
            action: () => editor.chain().toggleSuperscript().focus().run(),
            isActive: () => editor.isActive('superscript') || false,
            disabled: !editor.isEditable || !editor.can().toggleSuperscript(),
            shortcutKeys: ['mod', ','],
          })
        }

        if (hasExtension(editor, 'code')) {
          items.push({
            title: t('editor.code.tooltip'),
            icon: 'Code' as const,
            action: () => editor.chain().toggleCode().focus().run(),
            isActive: () => editor.isActive('code') || false,
            disabled: !editor.isEditable || !editor.can().toggleCode(),
            shortcutKeys: ['mod', 'E'],
          })
        }

        return {
          component: ActionDropdownButton,
          componentProps: {
            icon: 'MoreMark' as const,
            tooltip: t('editor.moremark'),
            disabled: !editor.isEditable || items.every((item) => item.disabled),
            items,
          },
        }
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

