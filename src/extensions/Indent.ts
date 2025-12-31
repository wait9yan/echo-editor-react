import { Extension, isList } from '@tiptap/core';
import type { Command, Editor } from '@tiptap/core';
import { TextSelection, AllSelection, Transaction } from '@tiptap/pm/state';
import { ActionButton } from '@/components/ActionButton';
import type { GeneralOptions } from '@/types';

export const enum IndentProps {
	max = 7,
	min = 0,
	more = 1,
	less = -1,
}

export interface IndentOptions extends GeneralOptions<IndentOptions> {
	types: string[];
	minIndent: number;
	maxIndent: number;
}

declare module '@tiptap/core' {
	interface Commands<ReturnType> {
		indent: {
			indent: () => ReturnType;
			outdent: () => ReturnType;
		};
	}
}

function clamp(val: number, min: number, max: number): number {
	if (val < min) return min;
	if (val > max) return max;
	return val;
}

function setNodeIndentMarkup(tr: Transaction, pos: number, delta: number): Transaction {
	if (!tr.doc) return tr;

	const node = tr.doc.nodeAt(pos);
	if (!node) return tr;

	const indent = clamp((node.attrs.indent || 0) + delta, IndentProps.min, IndentProps.max);

	if (indent === node.attrs.indent) return tr;

	const nodeAttrs = { ...node.attrs, indent };

	return tr.setNodeMarkup(pos, node.type, nodeAttrs, node.marks);
}

function updateIndentLevel(tr: Transaction, delta: number, types: string[], editor: Editor): Transaction {
	const { doc, selection } = tr;

	if (!doc || !selection) return tr;

	if (!(selection instanceof TextSelection || selection instanceof AllSelection)) {
		return tr;
	}

	const { from, to } = selection;

	doc.nodesBetween(from, to, (node, pos) => {
		const nodeType = node.type;

		if (types.includes(nodeType.name)) {
			tr = setNodeIndentMarkup(tr, pos, delta);
			return false;
		} else if (isList(node.type.name, editor.extensionManager.extensions)) {
			return false;
		}
		return true;
	});

	return tr;
}

function createIndentCommand({ delta, types }: { delta: number; types: string[] }): Command {
	return ({ state, dispatch, editor }) => {
		const { selection } = state;
		let { tr } = state;
		tr = tr.setSelection(selection);
		tr = updateIndentLevel(tr, delta, types, editor);

		if (tr.docChanged) {
			dispatch && dispatch(tr);
			return true;
		}

		return false;
	};
}

export const Indent = Extension.create<IndentOptions>({
	name: 'indent',

	addOptions() {
		return {
			...this.parent?.(),
			types: ['paragraph', 'heading', 'blockquote'],
			minIndent: IndentProps.min,
			maxIndent: IndentProps.max,
			button: ({ editor, t }) => {
				const { selection } = editor.state;
				const node = selection.$anchor.parent;

				return [
					{
						component: ActionButton,
						componentProps: {
							action: () => editor.chain().indent().focus().run(),
							disabled: !editor?.isEditable || node?.attrs?.indent >= IndentProps.max || !editor.can().indent(),
							shortcutKeys: ['Tab'],
							icon: 'Indent' as const,
							tooltip: t('editor.indent.tooltip'),
						},
					},
					{
						component: ActionButton,
						componentProps: {
							action: () => editor.chain().outdent().focus().run(),
							shortcutKeys: ['Shift', 'Tab'],
							disabled: !editor?.isEditable || node?.attrs?.indent <= IndentProps.min || !editor.can().outdent(),
							icon: 'Outdent' as const,
							tooltip: t('editor.outdent.tooltip'),
						},
					},
				];
			},
		};
	},

	addGlobalAttributes() {
		return [
			{
				types: this.options.types,
				attributes: {
					indent: {
						default: 0,
						parseHTML: (element) => {
							const indentAttr = element.getAttribute('data-indent');
							return (indentAttr ? parseInt(indentAttr, 10) : 0) || 0;
						},
						renderHTML: (attributes) => {
							if (!attributes.indent) return {};
							return { 'data-indent': attributes.indent };
						},
					},
				},
			},
		];
	},

	addCommands() {
		return {
			indent: () =>
				createIndentCommand({
					delta: IndentProps.more,
					types: this.options.types,
				}),
			outdent: () =>
				createIndentCommand({
					delta: IndentProps.less,
					types: this.options.types,
				}),
		};
	},

	addKeyboardShortcuts() {
		return {
			Tab: () => this.editor.commands.indent(),
			'Shift-Tab': () => this.editor.commands.outdent(),
		};
	},
});
