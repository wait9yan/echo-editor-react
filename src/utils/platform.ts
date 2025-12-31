export function isMac(): boolean {
  return typeof navigator !== 'undefined' && /Mac/.test(navigator.platform)
}

export function getShortcutKey(key: string): string {
  const isMacOS = isMac()

  const keyMap: Record<string, string> = {
    mod: isMacOS ? '⌘' : 'Ctrl',
    alt: isMacOS ? '⌥' : 'Alt',
    shift: '⇧',
    ctrl: isMacOS ? '⌃' : 'Ctrl',
  }

  return keyMap[key.toLowerCase()] || key.toUpperCase()
}

export function isFunction(val: unknown): val is Function {
  return typeof val === 'function'
}


