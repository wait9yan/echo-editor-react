import type { Editor } from '@tiptap/core'

export * from './platform'

export function hasExtension(editor: Editor, name: string): boolean {
  return editor.extensionManager.extensions.some((ext) => ext.name === name)
}

export function getCssUnitWithDefault(value?: string | number, defaultUnit = 'px'): string | undefined {
  if (value === undefined || value === null) return undefined
  if (typeof value === 'number') return `${value}${defaultUnit}`
  return value
}

export function throttle<T extends (...args: Parameters<T>) => ReturnType<T>>(
  fn: T,
  wait: number
): (...args: Parameters<T>) => void {
  let lastTime = 0
  let timeout: ReturnType<typeof setTimeout> | null = null

  return function (this: unknown, ...args: Parameters<T>) {
    const now = Date.now()
    const remaining = wait - (now - lastTime)

    if (remaining <= 0 || remaining > wait) {
      if (timeout) {
        clearTimeout(timeout)
        timeout = null
      }
      lastTime = now
      fn.apply(this, args)
    } else if (!timeout) {
      timeout = setTimeout(() => {
        lastTime = Date.now()
        timeout = null
        fn.apply(this, args)
      }, remaining)
    }
  }
}

export function isEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true
  if (typeof a !== typeof b) return false
  if (typeof a !== 'object' || a === null || b === null) return false
  
  const keysA = Object.keys(a as object)
  const keysB = Object.keys(b as object)
  
  if (keysA.length !== keysB.length) return false
  
  for (const key of keysA) {
    if (!keysB.includes(key)) return false
    if (!isEqual((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key])) {
      return false
    }
  }
  
  return true
}

export function differenceBy<T>(arr1: T[], arr2: T[], key: keyof T): T[] {
  const set = new Set(arr2.map((item) => item[key]))
  return arr1.filter((item) => !set.has(item[key]))
}

export function isFunction(value: unknown): value is (...args: unknown[]) => unknown {
  return typeof value === 'function'
}


