import './styles/index.css'

export { EchoEditor, default } from './components/EchoEditor'
export type { EchoEditorRef } from './components/EchoEditor'

export { ActionButton } from './components/ActionButton'
export { Toolbar } from './components/Toolbar'
export { ThemeToggle } from './components/ThemeToggle'

export { useTheme } from './hooks/useTheme'
export { useEditorStore } from './hooks/useEditorStore'
export { useLocale, useLocaleStore, zhHans, en } from './locales'

export * from './extensions'
export * from './types'
export * from './constants'
export { hasExtension } from './utils'

export { useEditor } from '@tiptap/react'
export type { Editor as EditorInstance, JSONContent } from '@tiptap/core'


