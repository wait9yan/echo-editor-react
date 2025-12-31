import { Link as TiptapLink } from '@tiptap/extension-link'
import type { LinkOptions as TiptapLinkOptions } from '@tiptap/extension-link'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface LinkOptions extends TiptapLinkOptions, GeneralOptions<LinkOptions> {}

export const Link = TiptapLink.extend<LinkOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      openOnClick: false,
      HTMLAttributes: {
        class: 'link',
        target: '_blank',
      },
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => {
            const previousUrl = editor.getAttributes('link').href
            const url = window.prompt('URL', previousUrl)

            if (url === null) return
            if (url === '') {
              editor.chain().focus().extendMarkRange('link').unsetLink().run()
              return
            }

            editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
          },
          isActive: () => editor.isActive('link') || false,
          disabled: !editor?.isEditable,
          icon: 'Link' as const,
          tooltip: t('editor.link.tooltip'),
        },
      }),
    }
  },
})


