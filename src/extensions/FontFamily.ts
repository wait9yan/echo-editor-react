import { FontFamily as TiptapFontFamily } from '@tiptap/extension-font-family'
import type { FontFamilyOptions as TiptapFontFamilyOptions } from '@tiptap/extension-font-family'
import { ActionMenuButton, type MenuItem } from '@/components/ActionMenuButton'
import type { GeneralOptions } from '@/types'
import { DEFAULT_FONT_FAMILY_MAP } from '@/constants'

export interface FontFamilyOptions extends TiptapFontFamilyOptions, GeneralOptions<FontFamilyOptions> {
  fontFamilies: Record<string, string>
}

export const FontFamily = TiptapFontFamily.extend<FontFamilyOptions>({
  addOptions() {
    return {
      ...this.parent?.(),
      fontFamilies: DEFAULT_FONT_FAMILY_MAP,
      button: ({ editor, extension, t }) => {
        const fontFamilies = (extension.options?.fontFamilies as Record<string, string>) || {}
        const items: MenuItem[] = [
          {
            title: t('editor.fontFamily.default'),
            isActive: () => {
              const { fontFamily } = editor.getAttributes('textStyle')
              return !fontFamily
            },
            action: () => editor?.chain().unsetFontFamily().focus().run(),
            disabled: !editor?.isEditable,
            divider: true,
          },
          ...Object.entries(fontFamilies).map(([key, value]) => ({
            title: key,
            isActive: () => editor.isActive({ fontFamily: value }) || false,
            action: () => editor?.chain().setFontFamily(value).focus().run(),
            disabled: !editor?.isEditable,
          })),
        ]

        return {
          component: ActionMenuButton,
          componentProps: {
            tooltip: t('editor.fontFamily.tooltip'),
            disabled: !editor?.isEditable,
            items,
            maxHeight: 280,
          },
        }
      },
    }
  },
})

