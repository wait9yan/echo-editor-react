import { Extension } from '@tiptap/core'
import Table from '@tiptap/extension-table'
import TableRow from '@tiptap/extension-table-row'
import TableCell from '@tiptap/extension-table-cell'
import TableHeader from '@tiptap/extension-table-header'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface TableOptions extends GeneralOptions<TableOptions> {
  resizable?: boolean
  handleWidth?: number
  cellMinWidth?: number
  lastColumnResizable?: boolean
  allowTableNodeSelection?: boolean
}

export const TableExtension = Extension.create<TableOptions>({
  name: 'tableExtension',

  addOptions() {
    return {
      divider: false,
      spacer: false,
      resizable: true,
      handleWidth: 5,
      cellMinWidth: 100,
      lastColumnResizable: true,
      allowTableNodeSelection: false,
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(),
          isActive: () => editor.isActive('table') || false,
          disabled: !editor?.isEditable,
          icon: 'Table' as const,
          tooltip: t('editor.table.tooltip'),
        },
      }),
    }
  },

  addExtensions() {
    return [
      Table.configure({
        resizable: this.options.resizable,
        handleWidth: this.options.handleWidth,
        cellMinWidth: this.options.cellMinWidth,
        lastColumnResizable: this.options.lastColumnResizable,
        allowTableNodeSelection: this.options.allowTableNodeSelection,
      }),
      TableRow,
      TableCell,
      TableHeader,
    ]
  },
})

export { TableExtension as Table }


