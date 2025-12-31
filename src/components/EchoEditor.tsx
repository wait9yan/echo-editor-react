import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useEditor, EditorContent, Editor } from '@tiptap/react'
import type { AnyExtension, JSONContent, EditorOptions } from '@tiptap/core'
import { cn } from '@/lib/utils'
import { useTheme } from '@/hooks/useTheme'
import { useLocale } from '@/locales'
import { useEditorStore } from '@/hooks/useEditorStore'
import { Toolbar } from './Toolbar'
import { differenceBy, getCssUnitWithDefault, isEqual, throttle } from '@/utils'
import { EDITOR_UPDATE_THROTTLE_WAIT_TIME } from '@/constants'
import type { EchoEditorProps } from '@/types'
import type { Theme, BorderRadius } from '@/constants'

export interface EchoEditorRef {
  editor: Editor | null
}

export function EchoEditor({
  value = '',
  output = 'html',
  dark,
  theme,
  radius,
  disabled = false,
  hideToolbar = false,
  removeDefaultWrapper = false,
  maxWidth,
  minHeight,
  maxHeight,
  extensions: propExtensions = [],
  editorClass,
  contentClass,
  customFullscreen = false,
  onChange,
  onChangeDetail,
  onFullscreenChange,
}: EchoEditorProps) {
  const { setTheme, setBorderRadius, setIsDark } = useTheme()
  const { t } = useLocale()
  const contentRef = useRef<HTMLDivElement>(null)
  const [isFocused, setIsFocused] = useState(false)
  const { extensions: storeExtensions, isFullscreen, setDisabled } = useEditorStore()

  const sortedExtensions = useMemo<AnyExtension[]>(() => {
    const allExtensions = [...storeExtensions, ...differenceBy(propExtensions, storeExtensions, 'name')]
    return allExtensions.map((ext, i) => ext.configure({ sort: i }))
  }, [storeExtensions, propExtensions])

  const getOutput = useCallback((editor: Editor): string | JSONContent => {
    if (removeDefaultWrapper) {
      if (editor.isEmpty) {
        return output === 'json' ? {} : ''
      }
    }

    switch (output) {
      case 'html':
        return editor.getHTML()
      case 'json':
        return editor.getJSON()
      case 'text':
        return editor.getText()
      default:
        return ''
    }
  }, [output, removeDefaultWrapper])

  const handleUpdate = useMemo(
    () =>
      throttle(({ editor }: { editor: Editor }) => {
        const outputValue = getOutput(editor)
        onChange?.(outputValue)
        onChangeDetail?.({ editor, output: outputValue })
      }, EDITOR_UPDATE_THROTTLE_WAIT_TIME),
    [getOutput, onChange, onChangeDetail]
  )

  const editorConfig = useMemo<Partial<EditorOptions>>(() => ({
    content: value,
    editorProps: {
      attributes: {
        class: 'EchoContentView',
      },
    },
    onUpdate: handleUpdate,
    extensions: sortedExtensions,
    editable: !disabled,
  }), [value, handleUpdate, sortedExtensions, disabled])

  const editor = useEditor(editorConfig)

  useEffect(() => {
    if (dark !== undefined) {
      setIsDark(dark)
    }
  }, [dark, setIsDark])

  useEffect(() => {
    if (theme !== undefined) {
      setTheme(theme as Theme)
    }
  }, [theme, setTheme])

  useEffect(() => {
    if (radius !== undefined) {
      setBorderRadius(radius as BorderRadius)
    }
  }, [radius, setBorderRadius])

  useEffect(() => {
    if (!editor) return
    const currentOutput = getOutput(editor)
    if (!isEqual(currentOutput, value)) {
      const { from, to } = editor.state.selection
      editor.commands.setContent(value, false)
      editor.commands.setTextSelection({ from, to })
    }
  }, [value, editor, getOutput])

  useEffect(() => {
    if (!editor) return
    editor.setEditable(!disabled)
    setDisabled(disabled)
  }, [disabled, editor, setDisabled])

  useEffect(() => {
    onFullscreenChange?.(isFullscreen)
  }, [isFullscreen, onFullscreenChange])

  useEffect(() => {
    if (!editor) return

    const handleFocus = () => setIsFocused(true)
    const handleBlur = () => setIsFocused(false)

    editor.on('focus', handleFocus)
    editor.on('blur', handleBlur)

    return () => {
      editor.off('focus', handleFocus)
      editor.off('blur', handleBlur)
    }
  }, [editor])

  const contentDynamicStyles = useMemo(() => ({
    ...(!customFullscreen && isFullscreen
      ? { height: '100%', overflowY: 'auto' as const }
      : {
          flex: '1',
          minHeight: getCssUnitWithDefault(minHeight),
          maxHeight: getCssUnitWithDefault(maxHeight),
          overflowY: 'auto' as const,
          scrollBehavior: 'smooth' as const,
          scrollbarWidth: 'thin' as const,
        }),
    maxWidth: getCssUnitWithDefault(maxWidth),
    width: maxWidth ? '100%' : undefined,
    margin: maxWidth ? '8px auto' : undefined,
  }), [customFullscreen, isFullscreen, minHeight, maxHeight, maxWidth])

  if (!editor) return null

  return (
    <div
      className={cn(
        'echo-editor',
        editorClass,
        isFocused && 'echo-editor-focus'
      )}
    >
      <div
        className={cn(
          'relative flex flex-col overflow-hidden',
          !customFullscreen && isFullscreen && '!fixed bg-background inset-0 z-[10] w-full h-full m-0 rounded-[0.5rem]'
        )}
      >
        {!hideToolbar && (
          <Toolbar
            editor={editor}
            disabled={disabled}
          />
        )}
        <div className="overflow-hidden relative flex-1">
          <EditorContent
            ref={contentRef}
            editor={editor}
            className={contentClass}
            style={contentDynamicStyles}
          />
        </div>
        {editor.storage.characterCount && (
          <div className="flex justify-between border-t p-3 items-center">
            <div className="flex flex-col">
              <div className="flex justify-end gap-3 text-sm">
                <span>
                  {editor.storage.characterCount.characters()}
                  {' '}
                  {t('editor.characters')}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default EchoEditor

