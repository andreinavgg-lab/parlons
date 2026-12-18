// Data model from ESPECIFICACION.md, section 6.

export type Level = 'A1' | 'A2' | 'B1' | 'B2'
export type PartOfSpeech = 'verb' | 'noun' | 'adj' | 'adv' | 'pron' | 'prep' | 'other'
export type Gender = 'm' | 'f'

/** Generated French content stays "pending" until the user verifies it. */
export type ReviewStatus = 'pending' | 'verified'

export interface VocabCard {
  id: string
  fr: string
  es: string
  pos: PartOfSpeech
  gender?: Gender
  example_fr?: string
  example_es?: string
  level: Level
  tags: string[]
  review?: ReviewStatus
}

export type Exercise =
  | { type: 'repeat'; fr: string; es: string }
  | { type: 'choose'; prompt_fr: string; options: string[]; answer: number }
  | { type: 'fill'; sentence_fr: string; answer: string }

export interface Lesson {
  id: string
  level: Level
  title_es: string
  icon: string
  summary_table?: string[][]
  vocab_ids: string[]
  exercises: Exercise[]
  review?: ReviewStatus
}

export interface SrsState {
  cardId: string
  ease: number
  interval: number
  reps: number
  due: string
}

export interface ScenarioTurn {
  role: 'user' | 'tutor'
  text_fr: string
  correction?: { wrong: string; right: string; note_es: string }[]
}

export interface Scenario {
  id: string
  icon: string
  title_es: string
  title_fr: string
  review?: ReviewStatus
}
