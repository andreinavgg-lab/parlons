import { Link } from 'react-router-dom'
import { Screen } from '../components/Screen'
import { SoonTag } from '../components/Tags'
import type { Level } from '../types'

const TODAY_TASKS = [
  { icon: '📇', title: 'Repasar vocabulario', detail: 'Tarjetas con repetición espaciada', phase: 1 },
  { icon: '📘', title: 'Lección A1: être', detail: 'Tabla de conjugación con colores', phase: 1 },
  { icon: '🎧', title: 'Escucha y repite', detail: '5 frases cortas', phase: 1 },
  { icon: '💬', title: 'Charla en el café', detail: 'Tutor IA o diálogo guiado', phase: 2 },
]

const LEVELS: { level: Level; label: string }[] = [
  { level: 'A1', label: 'Principiante' },
  { level: 'A2', label: 'Básico' },
  { level: 'B1', label: 'Intermedio' },
  { level: 'B2', label: 'Intermedio alto' },
]

function todayLabel() {
  return new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())
}

export function HomeScreen() {
  return (
    <Screen
      kicker_fr="Bonjour !"
      title="Tu cuaderno de hoy"
      action={
        <Link to="/ajustes" className="icon-button" aria-label="Ajustes">
          <span aria-hidden="true">⚙️</span>
        </Link>
      }
    >
      <section className="streak" aria-label="Racha">
        <span className="streak__flame" aria-hidden="true">
          🔥
        </span>
        <p>
          <strong className="streak__days">0 días</strong> de racha
          <span className="streak__date">{todayLabel()}</span>
        </p>
      </section>

      <section className="block">
        <h2 className="block__title">Tareas de hoy</h2>
        <ol className="task-list">
          {TODAY_TASKS.map((t) => (
            <li key={t.title} className="task" aria-disabled="true">
              <span className="task__icon" aria-hidden="true">
                {t.icon}
              </span>
              <span className="task__text">
                <strong>{t.title}</strong>
                <span>{t.detail}</span>
              </span>
              <SoonTag phase={t.phase} />
            </li>
          ))}
        </ol>
      </section>

      <section className="block">
        <h2 className="block__title">Mapa de niveles</h2>
        <ol className="level-map">
          {LEVELS.map((l) => (
            <li key={l.level} className="level-map__stop">
              <span className="level-map__badge">{l.level}</span>
              <span className="level-map__label">{l.label}</span>
              <span className="level-map__state">
                <span aria-hidden="true">⚪</span> Sin empezar
              </span>
            </li>
          ))}
        </ol>
        <p className="hint">
          El test de nivel (10 preguntas) llega en la Fase 1 y colorea este mapa con el semáforo 🟢 🟡 🔴.
        </p>
      </section>
    </Screen>
  )
}
