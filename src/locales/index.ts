import { create } from 'zustand'
import zhHans from './zh'
import en from './en'
import { DEFAULT_LANG_VALUE } from '@/constants'

interface LocaleState {
  lang: string
  messages: Record<string, Record<string, string>>
  setLang: (lang: string) => void
  t: (path: string) => string
}

export const useLocaleStore = create<LocaleState>((set, get) => ({
  lang: DEFAULT_LANG_VALUE,
  messages: { zhHans, en },
  setLang: (lang: string) => {
    const messages = get().messages
    if (Object.keys(messages).includes(lang)) {
      set({ lang })
    } else {
      console.warn(`Language "${lang}" not supported, using "${DEFAULT_LANG_VALUE}"`)
    }
  },
  t: (path: string) => {
    const { lang, messages } = get()
    return messages[lang]?.[path] || path
  },
}))

export function useLocale() {
  const { lang, t, setLang } = useLocaleStore()
  return { lang, t, setLang }
}

export { zhHans, en }
export default { zhHans, en }


