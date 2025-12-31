import { Extension } from '@tiptap/core'
import Document from '@tiptap/extension-document'
import Paragraph from '@tiptap/extension-paragraph'
import Text from '@tiptap/extension-text'
import Dropcursor from '@tiptap/extension-dropcursor'
import Gapcursor from '@tiptap/extension-gapcursor'
import HardBreak from '@tiptap/extension-hard-break'
import Placeholder from '@tiptap/extension-placeholder'
import Focus from '@tiptap/extension-focus'
import CharacterCount from '@tiptap/extension-character-count'
import TextStyle from '@tiptap/extension-text-style'

export interface BaseKitOptions {
  document?: false
  paragraph?: false
  text?: false
  dropcursor?: false | { color?: string; width?: number }
  gapcursor?: false
  hardBreak?: false
  placeholder?: false | { placeholder?: string }
  focus?: false | { className?: string; mode?: 'all' | 'deepest' | 'shallowest' }
  characterCount?: false | { limit?: number }
  textStyle?: false
}

export const BaseKit = Extension.create<BaseKitOptions>({
  name: 'baseKit',

  addExtensions() {
    const extensions = []

    if (this.options.document !== false) {
      extensions.push(Document)
    }

    if (this.options.paragraph !== false) {
      extensions.push(Paragraph)
    }

    if (this.options.text !== false) {
      extensions.push(Text)
    }

    if (this.options.dropcursor !== false) {
      extensions.push(
        Dropcursor.configure({
          color: '#ffe400',
          width: 2,
          ...(typeof this.options.dropcursor === 'object' ? this.options.dropcursor : {}),
        })
      )
    }

    if (this.options.gapcursor !== false) {
      extensions.push(Gapcursor)
    }

    if (this.options.hardBreak !== false) {
      extensions.push(HardBreak)
    }

    if (this.options.placeholder !== false) {
      extensions.push(
        Placeholder.configure({
          placeholder: '请输入正文',
          ...(typeof this.options.placeholder === 'object' ? this.options.placeholder : {}),
        })
      )
    }

    if (this.options.focus !== false) {
      extensions.push(
        Focus.configure({
          className: 'focus',
          mode: 'deepest',
          ...(typeof this.options.focus === 'object' ? this.options.focus : {}),
        })
      )
    }

    if (this.options.characterCount !== false) {
      extensions.push(
        CharacterCount.configure({
          ...(typeof this.options.characterCount === 'object' ? this.options.characterCount : {}),
        })
      )
    }

    if (this.options.textStyle !== false) {
      extensions.push(TextStyle)
    }

    return extensions
  },
})


