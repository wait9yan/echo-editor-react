import { Extension } from '@tiptap/core'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface ClearOptions extends GeneralOptions<ClearOptions> {}

export const Clear = Extension.create<ClearOptions>({
  name: 'clear',

  addOptions() {
    return {
      divider: false,
      spacer: false,
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().clearNodes().unsetAllMarks().run(),
          isActive: () => false,
          disabled: !editor?.isEditable,
          icon: 'Clear' as const,
          tooltip: t('editor.clear.tooltip'),
        },
      }),
    }
  },
})


