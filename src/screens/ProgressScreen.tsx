import { Screen } from '../components/Screen'
import type { Level } from '../types'

const STATS = [
  { icon: '🔥', label: 'Racha', value: '0 días' },
  { icon: '⭐', label: 'XP', value: '0' },
  { icon: '📘', label: 'Lecciones completadas', value: '0' },
]

const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2']

export function ProgressScreen() {
  return (
    <Screen kicker_fr="Mes progrès" title="Progreso">
      <dl className="stats">
        {STATS.map((s) => (
          <div key={s.label} className="stats__item">
            <dt>
              <span aria-hidden="true">{s.icon}</span> {s.label}
            </dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>

      <section className="block">
        <h2 className="block__title">Palabras dominadas por nivel</h2>
        <ul className="mastery">
          {LEVELS.map((level) => (
            <li key={level} className="mastery__row">
              <span className="level-map__badge">{level}</span>
              <span className="mastery__bar" role="img" aria-label={`${level}: 0 palabras`}>
                <span style={{ width: '0%' }} />
              </span>
              <span className="mastery__count">0</span>
            </li>
          ))}
        </ul>
        <p className="hint">Tu primer repaso de vocabulario empezará a llenar estas barras.</p>
      </section>
    </Screen>
  )
}
