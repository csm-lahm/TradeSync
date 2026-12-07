import type { ThemeSetting } from './settings'
import type { SectionProps } from './sections'

const themeChoices: { value: ThemeSetting; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

export function DisplaySection({ settings, update }: SectionProps) {
  return (
    <div className="setting">
      <div className="setting-label">Theme</div>
      <p className="setting-hint">System follows your Windows light or dark mode setting.</p>
      <div className="choice-group" role="radiogroup" aria-label="Theme">
        {themeChoices.map((choice) => (
          <label key={choice.value} className="choice">
            <input
              type="radio"
              name="theme"
              value={choice.value}
              checked={settings.theme === choice.value}
              onChange={() => update({ theme: choice.value })}
            />
            {choice.label}
          </label>
        ))}
      </div>
    </div>
  )
}
