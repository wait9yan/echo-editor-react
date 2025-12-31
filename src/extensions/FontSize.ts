import { Extension } from '@tiptap/core'
import { ActionMenuButton, type MenuItem } from '@/components/ActionMenuButton'
import type { GeneralOptions } from '@/types'
import { DEFAULT_FONT_SIZE_LIST, DEFAULT_FONT_SIZE_VALUE } from '@/constants'

export interface FontSizeOptions extends GeneralOptions<FontSizeOptions> {
  types: string[]
  fontSizes: string[]
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    fontSize: {
      setFontSize: (fontSize: string) => ReturnType
      unsetFontSize: () => ReturnType
    }
  }
}

export const FontSize = Extension.create<FontSizeOptions>({
  name: 'fontSize',

  addOptions() {
    return {
      ...this.parent?.(),
      types: ['textStyle'],
      fontSizes: [...DEFAULT_FONT_SIZE_LIST],
      button: ({ editor, extension, t }) => {
        const fontSizes = (extension.options?.fontSizes as FontSizeOptions['fontSizes']) || []
        const items: MenuItem[] = [DEFAULT_FONT_SIZE_VALUE, ...fontSizes].map((k) => ({
          title: k === DEFAULT_FONT_SIZE_VALUE ? t('editor.fontSize.default.tooltip') : String(k),
          isActive: () => {
            const { fontSize } = editor.getAttributes('textStyle')
            const isDefault = k === DEFAULT_FONT_SIZE_VALUE
            const notFontSize = fontSize === undefined
            if (isDefault && notFontSize) return true
            return editor.isActive({ fontSize: String(k) }) || false
          },
          action: () => {
            if (k === DEFAULT_FONT_SIZE_VALUE) {
              editor?.chain().unsetFontSize().focus().run()
              return
            }
            editor?.chain().setFontSize(String(k)).focus().run()
          },
          disabled: !editor?.isEditable,
          divider: k === DEFAULT_FONT_SIZE_VALUE,
        }))
        const disabled = items.filter((k) => k.disabled).length === items.length

        return {
          component: ActionMenuButton,
          componentProps: {
            icon: 'FontSize' as const,
            tooltip: t('editor.fontSize.tooltip'),
            disabled,
            items,
            maxHeight: 280,
          },
        }
      },
    }
  },

  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          fontSize: {
            default: null,
            parseHTML: (element) => element.style.fontSize.replace(/['"]+/g, ''),
            renderHTML: (attributes) => {
              if (!attributes.fontSize) return {}
              return { style: `font-size: ${attributes.fontSize}` }
            },
          },
        },
      },
    ]
  },

  addCommands() {
    return {
      setFontSize:
        (fontSize) =>
        ({ chain }) =>
          chain().setMark('textStyle', { fontSize }).run(),
      unsetFontSize:
        () =>
        ({ chain }) =>
          chain().setMark('textStyle', { fontSize: null }).removeEmptyTextStyle().run(),
    }
  },
})

