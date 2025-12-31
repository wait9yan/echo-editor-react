import { OrderedList as TiptapOrderedList } from '@tiptap/extension-ordered-list'
import type { OrderedListOptions as TiptapOrderedListOptions } from '@tiptap/extension-ordered-list'
import ListItem from '@tiptap/extension-list-item'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface OrderedListOptions extends TiptapOrderedListOptions, GeneralOptions<OrderedListOptions> {}

export const OrderedList = TiptapOrderedList.extend<OrderedListOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().toggleOrderedList().run(),
          isActive: () => editor.isActive('orderedList') || false,
          disabled: !editor?.isEditable || !editor.can().toggleOrderedList(),
          icon: 'OrderedList' as const,
          shortcutKeys: ['mod', 'shift', '7'],
          tooltip: t('editor.orderedlist.tooltip'),
        },
      }),
    }
  },

  addExtensions() {
    return [ListItem]
  },
})


