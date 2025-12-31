import type { Editor as CoreEditor, Extension, JSONContent, AnyExtension } from '@tiptap/core'
import type { IconName } from '@/components/icons'
import type { Theme, BorderRadius } from '@/constants'

export type { Editor, JSONContent } from '@tiptap/core'

export interface EchoEditorOnChange {
  editor: CoreEditor
  output: string | JSONContent
}

export type ExtensionNameKeys =
  | 'bold'
  | 'italic'
  | 'underline'
  | 'strike'
  | 'color'
  | 'highlight'
  | 'heading'
  | 'textAlign'
  | 'bulletList'
  | 'orderedList'
  | 'taskList'
  | 'indent'
  | 'link'
  | 'image'
  | 'video'
  | 'table'
  | 'blockquote'
  | 'horizontalRule'
  | 'code'
  | 'codeBlock'
  | 'clear'
  | 'history'
  | 'fullscreen'

export interface GeneralOptions<T> {
  divider: boolean
  spacer: boolean
  button: ButtonView<T>
  toolbar?: boolean
}

export interface ButtonViewReturnComponentProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  action?: (...args: any[]) => void
  isActive?: () => boolean
  icon?: IconName
  tooltip?: string
  disabled?: boolean
  shortcutKeys?: string[]
  [x: string]: unknown
}

export interface ButtonViewReturn {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: React.ComponentType<any>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  componentProps: Record<string, any>
}

export interface ButtonViewParams<T = unknown> {
  editor: CoreEditor
  extension: Extension<T>
  t: (path: string) => string
}

export interface ButtonView<T = unknown> {
  (options: ButtonViewParams<T>): ButtonViewReturn | ButtonViewReturn[]
}

export interface EchoEditorProps {
  value?: string | JSONContent
  output?: 'html' | 'json' | 'text'
  dark?: boolean
  theme?: Theme
  radius?: BorderRadius
  disabled?: boolean
  hideToolbar?: boolean
  hideMenubar?: boolean
  hideBubble?: boolean
  removeDefaultWrapper?: boolean
  maxWidth?: string | number
  minHeight?: string | number
  maxHeight?: string | number
  extensions?: AnyExtension[]
  editorClass?: string
  contentClass?: string
  customFullscreen?: boolean
  onChange?: (value: string | JSONContent) => void
  onChangeDetail?: (detail: EchoEditorOnChange) => void
  onFullscreenChange?: (isFullscreen: boolean) => void
}


