import type { CSSProperties } from 'react'
import { categoryStyle, GENDERS, trafficLight } from '../theme/visual'
import type { Gender, PartOfSpeech, ReviewStatus } from '../types'

type WithColor = CSSProperties & { '--tag-color': string }

export function CategoryChip({ pos }: { pos: PartOfSpeech }) {
  const c = categoryStyle(pos)
  const style: WithColor = { '--tag-color': c.color }
  return (
    <span className="chip chip--category" style={style}>
      <span aria-hidden="true">{c.icon}</span> {c.label_es}
    </span>
  )
}

export function GenderTag({ gender }: { gender: Gender }) {
  const g = GENDERS[gender]
  const style: WithColor = { '--tag-color': g.color }
  return (
    <span className="chip chip--gender" style={style} title={g.label_es}>
      <span aria-hidden="true">{g.symbol}</span> <span lang="fr">{g.article}</span>
      <span className="visually-hidden"> ({g.label_es})</span>
    </span>
  )
}

export function LightBadge({ score }: { score: number }) {
  const l = trafficLight(score)
  const style: WithColor = { '--tag-color': l.color }
  return (
    <span className="chip chip--light" style={style}>
      <span aria-hidden="true">{l.icon}</span> {Math.round(score)} % · {l.label_es}
    </span>
  )
}

export function ReviewTag({ status }: { status?: ReviewStatus }) {
  if (status !== 'pending') return null
  return (
    <span className="chip chip--review" title="Contenido generado: verifícalo con un diccionario o un hablante nativo.">
      <span aria-hidden="true">⏳</span> Pendiente de revisión
    </span>
  )
}

export function SoonTag({ phase }: { phase: number }) {
  return <span className="chip chip--soon">Fase {phase}</span>
}
