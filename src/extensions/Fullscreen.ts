import { Extension } from '@tiptap/core'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'
import { useEditorStore } from '@/hooks/useEditorStore'

export interface FullscreenOptions extends GeneralOptions<FullscreenOptions> {}

export const Fullscreen = Extension.create<FullscreenOptions>({
  name: 'fullscreen',

  addOptions() {
    return {
      divider: false,
      spacer: false,
      button: ({ t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => {
            useEditorStore.getState().toggleFullscreen()
          },
          isActive: () => useEditorStore.getState().isFullscreen,
          disabled: false,
          icon: 'Fullscreen' as const,
          tooltip: t('editor.fullscreen.tooltip.fullscreen'),
        },
      }),
    }
  },
})


