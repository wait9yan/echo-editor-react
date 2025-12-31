import { Strike as TiptapStrike } from '@tiptap/extension-strike'
import type { StrikeOptions as TiptapStrikeOptions } from '@tiptap/extension-strike'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface StrikeOptions extends TiptapStrikeOptions, GeneralOptions<StrikeOptions> {}

export const Strike = TiptapStrike.extend<StrikeOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().toggleStrike().run(),
          isActive: () => editor.isActive('strike') || false,
          disabled: !editor?.isEditable || !editor.can().toggleStrike(),
          icon: 'Strike' as const,
          shortcutKeys: ['mod', 'shift', 'S'],
          tooltip: t('editor.strike.tooltip'),
        },
      }),
    }
  },
})


