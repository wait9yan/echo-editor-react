import { Extension } from '@tiptap/core'
import { PluginKey } from '@tiptap/pm/state'
import { Plugin } from '@tiptap/pm/state'
import type { Mark } from '@tiptap/pm/model'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface FormatPainterOptions extends GeneralOptions<FormatPainterOptions> {}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    painter: {
      setPainter: (marks: Mark[]) => ReturnType
    }
  }
}

export type PainterAction = {
  type: 'start' | 'end'
  marks: Mark[]
}

export const FormatPainter = Extension.create<FormatPainterOptions>({
  name: 'painter',

  addOptions() {
    return {
      ...this.parent?.(),
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => {
            editor.commands.setPainter(editor?.state.selection.$head.marks() as Mark[])
          },
          icon: 'PaintBucket' as const,
          tooltip: t('editor.format'),
        },
      }),
    }
  },

  addCommands() {
    return {
      setPainter:
        (marks: Mark[]) =>
        ({
          view: {
            dispatch,
            state: { tr },
            dom,
          },
        }) => {
          const svgCursor = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#000" d="M9 22v-6H4V7q0-1.65 1.175-2.825T8 3h12v13h-5v6zM6 10h12V5h-1v4h-2V5h-1v2h-2V5H8q-.825 0-1.412.588T6 7zm0 4h12v-2H6zm0 0v-2z"/></svg>`
          const encodedSvg = encodeURIComponent(svgCursor)
          const cursorUrl = `url("data:image/svg+xml;utf8,${encodedSvg}"), auto`

          dom.style.cursor = cursorUrl
          dispatch(tr.setMeta('painterAction', { type: 'start', marks }))
          return true
        },
    }
  },

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey('format-painter'),
        state: {
          init: () => [] as Mark[],
          apply: (tr, set) => {
            const action = tr.getMeta('painterAction') as PainterAction
            if (action && action.type === 'start') {
              set = action.marks
            } else if (action && action.type === 'end') {
              set = []
            }
            return set
          },
        },
        props: {
          handleDOMEvents: {
            mousedown(view) {
              const marks = this.getState(view.state) as Mark[]
              if (!marks || marks.length === 0) {
                view.dom.style.cursor = ''
                return false
              }

              const mouseup = () => {
                document.removeEventListener('mouseup', mouseup)

                const {
                  dispatch,
                  state: { tr, selection },
                  dom,
                } = view
                dom.style.cursor = ''

                let newTr = tr.removeMark(selection.from, selection.to)
                for (const mark of marks) {
                  if (mark.type.name !== 'link') {
                    newTr = newTr.addMark(selection.from, selection.to, mark)
                  }
                }

                dispatch(newTr.setMeta('painterAction', { type: 'end' }))
              }

              document.addEventListener('mouseup', mouseup)
              return true
            },
          },
        },
      }),
    ]
  },
})

