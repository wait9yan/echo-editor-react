import { Node, mergeAttributes } from '@tiptap/core'
import { ActionButton } from '@/components/ActionButton'
import type { GeneralOptions } from '@/types'

export interface VideoOptions extends GeneralOptions<VideoOptions> {
  HTMLAttributes: Record<string, string>
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    video: {
      setVideo: (options: { src: string; width?: number | string }) => ReturnType
    }
  }
}

export const Video = Node.create<VideoOptions>({
  name: 'video',
  group: 'block',
  atom: true,
  draggable: true,

  addOptions() {
    return {
      ...this.parent?.(),
      HTMLAttributes: {},
      button: ({ editor, t }) => ({
        component: ActionButton,
        componentProps: {
          action: () => {
            const url = window.prompt('Video URL')
            if (url) {
              editor.chain().focus().setVideo({ src: url }).run()
            }
          },
          isActive: () => false,
          disabled: !editor?.isEditable,
          icon: 'Video' as const,
          tooltip: t('editor.video.tooltip'),
        },
      }),
    }
  },

  addAttributes() {
    return {
      src: { default: null },
      width: { default: '100%' },
      'data-type': { default: 'video' },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'video[src]',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'video',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        controls: 'true',
        style: `width: ${HTMLAttributes.width}`,
      }),
    ]
  },

  addCommands() {
    return {
      setVideo:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options,
          })
        },
    }
  },
})

