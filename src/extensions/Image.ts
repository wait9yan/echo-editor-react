import { Image as TiptapImage } from '@tiptap/extension-image'
import type { ImageOptions as TiptapImageOptions } from '@tiptap/extension-image'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface ImageOptions extends TiptapImageOptions, GeneralOptions<ImageOptions> {}

export const Image = TiptapImage.extend<ImageOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      inline: false,
      allowBase64: true,
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => {
            const url = window.prompt('Image URL')
            if (url) {
              editor.chain().focus().setImage({ src: url }).run()
            }
          },
          isActive: () => false,
          disabled: !editor?.isEditable,
          icon: 'Image' as const,
          tooltip: t('editor.image.tooltip'),
        },
      }),
    }
  },
})


