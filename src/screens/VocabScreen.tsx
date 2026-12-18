import demoCards from '../../content/demo-cards.json'
import { Screen } from '../components/Screen'
import { CategoryChip, GenderTag, ReviewTag } from '../components/Tags'
import { CATEGORIES } from '../theme/visual'
import type { VocabCard } from '../types'

const cards = demoCards as VocabCard[]

export function VocabScreen() {
  const sample = cards[0]
  return (
    <Screen kicker_fr="Les mots" title="Vocabulario">
      <article className="flashcard" aria-label="Tarjeta de ejemplo">
        <div className="flashcard__meta">
          <CategoryChip pos={sample.pos} />
          {sample.gender && <GenderTag gender={sample.gender} />}
          <ReviewTag status={sample.review} />
        </div>
        <p className="flashcard__word" lang="fr">
          {sample.gender === 'f' ? 'la ' : sample.gender === 'm' ? 'le ' : ''}
          {sample.fr}
        </p>
        <p className="flashcard__translation">{sample.es}</p>
        <p className="flashcard__example">
          <span lang="fr">{sample.example_fr}</span>
          <span>{sample.example_es}</span>
        </p>
        <div className="grade-row" aria-label="Calificación (disponible en la Fase 1)">
          {['Otra vez', 'Difícil', 'Bien', 'Fácil'].map((g) => (
            <button key={g} type="button" className="grade" disabled>
              {g}
            </button>
          ))}
        </div>
      </article>
      <p className="hint">
        Así se verá cada tarjeta. En la Fase 1 llegan unas 100 palabras A1 con audio 🔊 y repetición espaciada.
      </p>

      <section className="block">
        <h2 className="block__title">Código de colores</h2>
        <ul className="legend">
          {Object.entries(CATEGORIES).map(([pos, c]) => (
            <li key={pos} className="legend__row">
              <span className="legend__swatch" style={{ background: c.color }} aria-hidden="true" />
              <span aria-hidden="true">{c.icon}</span>
              <span>{c.label_es}</span>
            </li>
          ))}
        </ul>
        <div className="legend legend--inline">
          <GenderTag gender="m" /> <span>masculino</span>
          <GenderTag gender="f" /> <span>femenino</span>
        </div>
      </section>
    </Screen>
  )
}
