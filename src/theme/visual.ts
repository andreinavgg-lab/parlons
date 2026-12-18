// Visual system from ESPECIFICACION.md, section 5.
// Every color is paired with an icon and a text label: color is never the only cue.

import type { Gender, PartOfSpeech } from '../types'

export interface CategoryStyle {
  label_es: string
  color: string
  icon: string
}

export const CATEGORIES: Record<Exclude<PartOfSpeech, 'other'>, CategoryStyle> = {
  verb: { label_es: 'Verbo', color: '#E63946', icon: '⚡' },
  noun: { label_es: 'Sustantivo', color: '#1D6FD8', icon: '📦' },
  adj: { label_es: 'Adjetivo', color: '#2A9D59', icon: '🎨' },
  adv: { label_es: 'Adverbio', color: '#F4A261', icon: '🏃' },
  pron: { label_es: 'Pronombre', color: '#8E44AD', icon: '👤' },
  prep: { label_es: 'Preposición', color: '#7F8C8D', icon: '📍' },
}

export const OTHER_CATEGORY: CategoryStyle = {
  label_es: 'Otra',
  color: '#5B6478',
  icon: '🔹',
}

export function categoryStyle(pos: PartOfSpeech): CategoryStyle {
  return pos === 'other' ? OTHER_CATEGORY : CATEGORIES[pos]
}

export interface GenderStyle {
  symbol: string
  article: string
  label_es: string
  color: string
}

export const GENDERS: Record<Gender, GenderStyle> = {
  m: { symbol: '♂', article: 'le', label_es: 'masculino', color: '#1D6FD8' },
  f: { symbol: '♀', article: 'la', label_es: 'femenino', color: '#D63A84' },
}

export type Light = 'green' | 'yellow' | 'red'

export interface LightStyle {
  light: Light
  icon: string
  label_es: string
  color: string
}

const LIGHTS: Record<Light, LightStyle> = {
  green: { light: 'green', icon: '🟢', label_es: 'Muy bien', color: '#2A9D59' },
  yellow: { light: 'yellow', icon: '🟡', label_es: 'Casi', color: '#D99A1E' },
  red: { light: 'red', icon: '🔴', label_es: 'A practicar', color: '#E63946' },
}

/** Traffic light for pronunciation and progress: green ≥ 85, yellow 60–84, red < 60. */
export function trafficLight(score: number): LightStyle {
  if (score >= 85) return LIGHTS.green
  if (score >= 60) return LIGHTS.yellow
  return LIGHTS.red
}
