import { Extension } from '@tiptap/core';
import History from '@tiptap/extension-history';
import { ActionButton } from '@/components/ActionButton';
import type { GeneralOptions } from '@/types';

export interface HistoryOptions extends GeneralOptions<HistoryOptions> {
	depth?: number;
	newGroupDelay?: number;
}

export const HistoryExtension = Extension.create<HistoryOptions>({
	name: 'historyExtension',

	addOptions() {
		return {
			divider: false,
			spacer: false,
			depth: 100,
			newGroupDelay: 500,
			button: ({ editor, t }) => [
				{
					component: ActionButton,
					componentProps: {
						action: () => editor?.chain().focus().undo().run(),
						isActive: () => false,
						disabled: !editor?.isEditable || !editor.can().undo(),
						icon: 'Undo' as const,
						shortcutKeys: ['mod', 'Z'],
						tooltip: t('editor.undo.tooltip'),
					},
				},
				{
					component: ActionButton,
					componentProps: {
						action: () => editor?.chain().focus().redo().run(),
						isActive: () => false,
						disabled: !editor?.isEditable || !editor.can().redo(),
						icon: 'Redo' as const,
						shortcutKeys: ['mod', 'shift', 'Z'],
						tooltip: t('editor.redo.tooltip'),
					},
				},
			],
		};
	},

	addExtensions() {
		return [
			History.configure({
				depth: this.options.depth,
				newGroupDelay: this.options.newGroupDelay,
			}),
		];
	},
});
export { HistoryExtension as History };
