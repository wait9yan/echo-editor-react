import { HorizontalRule as TiptapHorizontalRule } from '@tiptap/extension-horizontal-rule'
import type { HorizontalRuleOptions as TiptapHorizontalRuleOptions } from '@tiptap/extension-horizontal-rule'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface HorizontalRuleOptions extends TiptapHorizontalRuleOptions, GeneralOptions<HorizontalRuleOptions> {}

export const HorizontalRule = TiptapHorizontalRule.extend<HorizontalRuleOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().setHorizontalRule().run(),
          isActive: () => false,
          disabled: !editor?.isEditable,
          icon: 'HorizontalRule' as const,
          tooltip: t('editor.horizontalrule.tooltip'),
        },
      }),
    }
  },
})


