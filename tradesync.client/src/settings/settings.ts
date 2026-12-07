import { useEffect, useState } from 'react'

// Every user preference lives in this one object, saved to the browser's localStorage.
// To add a setting: add a field here, give it a default, and add a control for it in a section (sections.tsx).
export type ThemeSetting = 'system' | 'light' | 'dark'

export interface Settings {
  theme: ThemeSetting
}

export const defaultSettings: Settings = {
  theme: 'system',
}

const storageKey = 'tradesync.settings'

function loadSettings(): Settings {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}')
    // Merging over the defaults means settings added later get their default value automatically.
    return { ...defaultSettings, ...saved }
  } catch {
    return defaultSettings
  }
}

export type UpdateSettings = (changes: Partial<Settings>) => void

export function useSettings(): [Settings, UpdateSettings] {
  const [settings, setSettings] = useState<Settings>(loadSettings)

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(settings))
  }, [settings])

  const update: UpdateSettings = (changes) => setSettings((current) => ({ ...current, ...changes }))
  return [settings, update]
}

// Puts data-theme="light" or "dark" on <html>, which switches the CSS variables in index.css.
// "system" follows the operating system and updates live if it changes.
export function useApplyTheme(theme: ThemeSetting) {
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const resolved = theme === 'system' ? (media.matches ? 'dark' : 'light') : theme
      document.documentElement.dataset.theme = resolved
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [theme])
}
