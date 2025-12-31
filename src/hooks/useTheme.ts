import { useCallback, useEffect, useState } from 'react'
import { THEMES, DEFAULT_THEME, DEFAULT_BORDER_RADIUS, BORDER_RADIUS } from '@/constants'
import type { Theme, BorderRadius } from '@/constants'

const STORAGE_KEYS = {
  THEME: 'echo-editor-theme-color',
  RADIUS: 'echo-editor-border-radius',
  DARK: 'echo-editor-dark-mode',
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === 'undefined') return DEFAULT_THEME
    return (localStorage.getItem(STORAGE_KEYS.THEME) as Theme) || DEFAULT_THEME
  })

  const [borderRadius, setBorderRadiusState] = useState<BorderRadius>(() => {
    if (typeof window === 'undefined') return DEFAULT_BORDER_RADIUS
    const stored = localStorage.getItem(STORAGE_KEYS.RADIUS)
    return stored ? (parseFloat(stored) as BorderRadius) : DEFAULT_BORDER_RADIUS
  })

  const [isDark, setIsDarkState] = useState(() => {
    if (typeof window === 'undefined') return false
    const stored = localStorage.getItem(STORAGE_KEYS.DARK)
    if (stored !== null) return stored === 'true'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  const currentTheme = THEMES.find((t) => t.name === theme) || THEMES[0]

  const applyTheme = useCallback(() => {
    const colorConfig = currentTheme
    const colorScheme = isDark ? colorConfig.cssVars.dark : colorConfig.cssVars.light

    let themeStyleElement = document.getElementById('echo-editor-theme-styles')
    if (!themeStyleElement) {
      themeStyleElement = document.createElement('style')
      themeStyleElement.id = 'echo-editor-theme-styles'
      document.head.appendChild(themeStyleElement)
    }

    const cssRules = Object.entries(colorScheme)
      .map(([key, value]) => `.echo-editor, .echo-editor * { --${key}: ${value}; }`)
      .join('\n')

    themeStyleElement.textContent = cssRules

    const root = document.documentElement
    root.classList.remove(...THEMES.map((c) => `theme-${c.name}`))
    root.classList.add(`theme-${theme}`)

    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [currentTheme, isDark, theme])

  const applyBorderRadius = useCallback(() => {
    document.documentElement.style.setProperty('--radius', `${borderRadius}rem`)
  }, [borderRadius])

  useEffect(() => {
    applyTheme()
    applyBorderRadius()
  }, [applyTheme, applyBorderRadius])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem(STORAGE_KEYS.DARK)) {
        setIsDarkState(e.matches)
      }
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme)
    localStorage.setItem(STORAGE_KEYS.THEME, newTheme)
  }, [])

  const setBorderRadius = useCallback((newRadius: BorderRadius) => {
    setBorderRadiusState(newRadius)
    localStorage.setItem(STORAGE_KEYS.RADIUS, String(newRadius))
  }, [])

  const setIsDark = useCallback((dark: boolean) => {
    setIsDarkState(dark)
    localStorage.setItem(STORAGE_KEYS.DARK, String(dark))
  }, [])

  const toggleDark = useCallback(() => {
    setIsDark(!isDark)
  }, [isDark, setIsDark])

  return {
    theme,
    borderRadius,
    isDark,
    themes: THEMES,
    borderRadiusOptions: BORDER_RADIUS,
    currentTheme,
    setTheme,
    setBorderRadius,
    setIsDark,
    toggleDark,
  }
}


