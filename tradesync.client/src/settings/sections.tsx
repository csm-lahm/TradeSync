import type { ComponentType } from 'react'
import { DisplaySection } from './DisplaySection'
import type { Settings, UpdateSettings } from './settings'

export interface SectionProps {
  settings: Settings
  update: UpdateSettings
}

export interface OptionsSection {
  id: string
  label: string
  component: ComponentType<SectionProps>
}

// The categories shown on the left of the Options panel, in order.
// To add one: write a component like DisplaySection.tsx and add an entry here.
export const optionsSections: OptionsSection[] = [{ id: 'display', label: 'Display', component: DisplaySection }]
