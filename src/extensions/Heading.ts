import { Heading as TiptapHeading } from '@tiptap/extension-heading'
import type { HeadingOptions as TiptapHeadingOptions } from '@tiptap/extension-heading'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface HeadingOptions extends TiptapHeadingOptions, GeneralOptions<HeadingOptions> {}

export const Heading = TiptapHeading.extend<HeadingOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      levels: [1, 2, 3, 4, 5, 6],
      button: ({ editor, t }) => [
        {
          component: ActionButton,
          componentProps: {
            action: () => editor?.chain().focus().toggleHeading({ level: 1 }).run(),
            isActive: () => editor.isActive('heading', { level: 1 }) || false,
            disabled: !editor?.isEditable,
            icon: 'Heading1' as const,
            tooltip: t('editor.heading.h1.tooltip'),
          },
        },
        {
          component: ActionButton,
          componentProps: {
            action: () => editor?.chain().focus().toggleHeading({ level: 2 }).run(),
            isActive: () => editor.isActive('heading', { level: 2 }) || false,
            disabled: !editor?.isEditable,
            icon: 'Heading2' as const,
            tooltip: t('editor.heading.h2.tooltip'),
          },
        },
        {
          component: ActionButton,
          componentProps: {
            action: () => editor?.chain().focus().toggleHeading({ level: 3 }).run(),
            isActive: () => editor.isActive('heading', { level: 3 }) || false,
            disabled: !editor?.isEditable,
            icon: 'Heading3' as const,
            tooltip: t('editor.heading.h3.tooltip'),
          },
        },
      ],
    }
  },
})


