import { Extension } from '@tiptap/core'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface TaskListOptions extends GeneralOptions<TaskListOptions> {
  taskItem?: { nested?: boolean }
}

export const TaskListExtension = Extension.create<TaskListOptions>({
  name: 'taskListExtension',

  addOptions() {
    return {
      divider: false,
      spacer: false,
      taskItem: { nested: true },
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => editor?.chain().focus().toggleTaskList().run(),
          isActive: () => editor.isActive('taskList') || false,
          disabled: !editor?.isEditable || !editor.can().toggleTaskList(),
          icon: 'TaskList' as const,
          shortcutKeys: ['mod', 'shift', '9'],
          tooltip: t('editor.tasklist.tooltip'),
        },
      }),
    }
  },

  addExtensions() {
    return [
      TaskList,
      TaskItem.configure({
        nested: this.options.taskItem?.nested ?? true,
      }),
    ]
  },
})

export { TaskListExtension as TaskList }


