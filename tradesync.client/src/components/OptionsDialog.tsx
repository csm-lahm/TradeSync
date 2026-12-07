import { useEffect, useRef, useState } from 'react'
import { optionsSections } from '../settings/sections'
import type { Settings, UpdateSettings } from '../settings/settings'

interface OptionsDialogProps {
  open: boolean
  onClose: () => void
  settings: Settings
  update: UpdateSettings
}

// A Visual Studio style Options panel. Changes apply right away, so there is no OK/Cancel.
// Uses the browser's built-in <dialog>, which handles the backdrop, Escape to close and keyboard focus.
export function OptionsDialog({ open, onClose, settings, update }: OptionsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [activeId, setActiveId] = useState(optionsSections[0].id)
  const active = optionsSections.find((s) => s.id === activeId) ?? optionsSections[0]
  const ActiveSection = active.component

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="options-dialog"
      aria-labelledby="options-title"
      onClose={onClose}
      // A click that lands on the dialog element itself (not its contents) is a click on the backdrop.
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <header className="options-header">
        <h2 id="options-title">Options</h2>
        <button type="button" className="icon-button" onClick={onClose} aria-label="Close options">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </header>

      <div className="options-body">
        <nav className="options-nav" aria-label="Option categories">
          {optionsSections.map((section) => (
            <button
              key={section.id}
              type="button"
              className={section.id === activeId ? 'active' : undefined}
              aria-current={section.id === activeId ? 'page' : undefined}
              onClick={() => setActiveId(section.id)}
            >
              {section.label}
            </button>
          ))}
        </nav>

        <section className="options-content" aria-label={active.label}>
          <h3>{active.label}</h3>
          <ActiveSection settings={settings} update={update} />
        </section>
      </div>
    </dialog>
  )
}

// Gear icon from Lucide (ISC license).
export function GearIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}
