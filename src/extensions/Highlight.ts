import { Highlight as TiptapHighlight } from '@tiptap/extension-highlight'
import type { HighlightOptions as TiptapHighlightOptions } from '@tiptap/extension-highlight'
import { ColorActionButton } from '@/components/ColorActionButton'
import type { GeneralOptions } from '@/types'

export interface HighlightOptions extends TiptapHighlightOptions, GeneralOptions<HighlightOptions> {}

export const Highlight = TiptapHighlight.extend<HighlightOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      multicolor: true,
      button: ({ editor, t }) => ({
        component: ColorActionButton,
        componentProps: {
          action: (color?: string) => {
            if (typeof color === 'string') editor.chain().focus().setHighlight({ color }).run()
            if (typeof color === 'undefined') editor.chain().focus().unsetHighlight().run()
          },
          isActive: () => editor.isActive('highlight') || false,
          disabled: !editor?.isEditable || !editor.can().setHighlight(),
          tooltip: t('editor.highlight.tooltip'),
          type: 'highlight' as const,
        },
      }),
    }
  },
})

