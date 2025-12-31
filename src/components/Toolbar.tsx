import { useState, useEffect, useCallback } from 'react'
import type { Editor } from '@tiptap/core'
import { useLocale } from '@/locales'
import type { ButtonViewReturn } from '@/types'
import { Separator } from '@/components/ui/separator'
import { isFunction } from '@/utils'

interface Menu {
  button: ButtonViewReturn
  divider: boolean
  spacer: boolean
}

interface ToolbarProps {
  editor: Editor
  disabled?: boolean
}

export function Toolbar({ editor, disabled = false }: ToolbarProps) {
  const { t } = useLocale()
  const [, forceUpdate] = useState(0)

  useEffect(() => {
    const updateHandler = () => forceUpdate((n) => n + 1)
    editor.on('transaction', updateHandler)
    return () => {
      editor.off('transaction', updateHandler)
    }
  }, [editor])

  const getItems = useCallback(() => {
    const extensions = [...editor.extensionManager.extensions]
    const sortExtensions = extensions.sort((a, b) => {
      const aSort = (a.options as { sort?: number }).sort ?? -1
      const bSort = (b.options as { sort?: number }).sort ?? -1
      return aSort - bSort
    })

    const menus: Menu[] = []

    for (const extension of sortExtensions) {
      const { button, divider = false, spacer = false, toolbar = true } = extension.options as {
        button?: (params: { editor: Editor; extension: typeof extension; t: typeof t }) => ButtonViewReturn | ButtonViewReturn[]
        divider?: boolean
        spacer?: boolean
        toolbar?: boolean
      }

      if (!button || !isFunction(button) || !toolbar) continue

      const _button = button({ editor, extension, t })

      if (Array.isArray(_button)) {
        const menu: Menu[] = _button.map((k, i) => ({
          button: k,
          divider: i === _button.length - 1 ? divider : false,
          spacer: i === 0 ? spacer : false,
        }))
        menus.push(...menu)
        continue
      }

      menus.push({ button: _button, divider, spacer })
    }

    return menus
  }, [editor, t])

  const items = getItems()

  if (items.length === 0) return null

  return (
    <div className="sticky top-0 h-auto bg-background z-10 overflow-visible rounded-t-[0.5rem]">
      <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-y-1 gap-x-1 items-center py-0.5">
        {items.map((item, index) => {
          const Component = item.button.component
          return (
            <div key={index} className="flex items-center">
              {item.spacer && <Separator orientation="vertical" className="h-4 mx-2.5" />}
              <Component
                {...item.button.componentProps}
                disabled={disabled || item.button.componentProps?.disabled}
              />
              {item.divider && <Separator orientation="vertical" className="h-auto mx-2" />}
            </div>
          )
        })}
      </div>
    </div>
  )
}
