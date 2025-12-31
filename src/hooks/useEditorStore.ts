import { create } from 'zustand'
import type { AnyExtension } from '@tiptap/core'
import { DEFAULT_LANG_VALUE } from '@/constants'

interface EditorState {
  extensions: AnyExtension[]
  defaultLang: string
  isFullscreen: boolean
  color?: string
  highlight?: string
  showPreview: boolean
  specialCharacter: boolean
  spellCheck: boolean
  sourceCode: boolean
  findAndReplace: boolean
  printer: boolean
  disabled: boolean
}

interface EditorActions {
  setExtensions: (extensions: AnyExtension[]) => void
  toggleFullscreen: () => void
  togglePreview: () => void
  toggleSpecialCharacter: () => void
  toggleSourceCode: () => void
  toggleSpellCheck: () => void
  toggleFindAndReplace: () => void
  togglePrinter: () => void
  setDisabled: (disabled: boolean) => void
  setColor: (color?: string) => void
  setHighlight: (highlight?: string) => void
}

export const useEditorStore = create<EditorState & EditorActions>((set) => ({
  extensions: [],
  defaultLang: DEFAULT_LANG_VALUE,
  isFullscreen: false,
  color: undefined,
  highlight: undefined,
  showPreview: false,
  specialCharacter: false,
  spellCheck: false,
  sourceCode: false,
  findAndReplace: false,
  printer: false,
  disabled: false,

  setExtensions: (extensions) => set({ extensions }),
  toggleFullscreen: () => set((state) => ({ isFullscreen: !state.isFullscreen })),
  togglePreview: () => set((state) => ({ showPreview: !state.showPreview })),
  toggleSpecialCharacter: () => set((state) => ({ specialCharacter: !state.specialCharacter })),
  toggleSourceCode: () => set((state) => ({ sourceCode: !state.sourceCode })),
  toggleSpellCheck: () => set((state) => ({ spellCheck: !state.spellCheck })),
  toggleFindAndReplace: () => set((state) => ({ findAndReplace: !state.findAndReplace })),
  togglePrinter: () => set((state) => ({ printer: !state.printer })),
  setDisabled: (disabled) => set({ disabled }),
  setColor: (color) => set({ color }),
  setHighlight: (highlight) => set({ highlight }),
}))


