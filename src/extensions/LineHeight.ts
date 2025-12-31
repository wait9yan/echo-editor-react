import { Extension } from '@tiptap/core'
import { ActionMenuButton, type MenuItem } from '@/components/ActionMenuButton'
import type { GeneralOptions } from '@/types'
import { DEFAULT_LINE_HEIGHT } from '@/constants'

export interface LineHeightOptions extends GeneralOptions<LineHeightOptions> {
  types: string[]
  lineHeights: string[]
  defaultHeight: string
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    lineHeight: {
      setLineHeight: (lineHeight: string) => ReturnType
      unsetLineHeight: () => ReturnType
    }
  }
}

export const LineHeight = Extension.create<LineHeightOptions>({
  name: 'lineHeight',

  addOptions() {
    return {
      ...this.parent?.(),
      types: ['paragraph', 'heading', 'list_item', 'todo_item'],
      lineHeights: ['100%', '115%', '150%', '200%', '250%', '300%'],
      defaultHeight: DEFAULT_LINE_HEIGHT,
      button: ({ editor, extension, t }) => {
        const lineHeights = extension.options?.lineHeights || []
        const items: MenuItem[] = [
          {
            title: t('editor.default'),
            isActive: () => {
              const { lineHeight } = editor.getAttributes('paragraph')
              return !lineHeight || lineHeight === DEFAULT_LINE_HEIGHT
            },
            action: () => editor.chain().unsetLineHeight().focus().run(),
            disabled: !editor?.isEditable,
            divider: true,
          },
          ...lineHeights.map((height: string) => ({
            title: height,
            isActive: () => {
              const { lineHeight } = editor.getAttributes('paragraph')
              return lineHeight === height
            },
            action: () => editor.chain().setLineHeight(height).focus().run(),
            disabled: !editor?.isEditable,
          })),
        ]

        return {
          component: ActionMenuButton,
          componentProps: {
            tooltip: t('editor.lineheight.tooltip'),
            disabled: !editor.isEditable,
            items,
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
          lineHeight: {
            default: null,
            parseHTML: (element) => element.style.lineHeight || this.options.defaultHeight,
            renderHTML: (attributes) => {
              if (attributes.lineHeight === this.options.defaultHeight || !attributes.lineHeight) {
                return {}
              }
              return { style: `line-height: ${attributes.lineHeight}` }
            },
          },
        },
      },
    ]
  },

  addCommands() {
    return {
      setLineHeight:
        (lineHeight) =>
        ({ commands }) => {
          return this.options.types.every((type) =>
            commands.updateAttributes(type, { lineHeight })
          )
        },
      unsetLineHeight:
        () =>
        ({ commands }) => {
          return this.options.types.every((type) =>
            commands.resetAttributes(type, 'lineHeight')
          )
        },
    }
  },
})

