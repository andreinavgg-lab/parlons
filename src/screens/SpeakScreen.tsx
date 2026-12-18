import scenarioData from '../../content/scenarios.json'
import { Screen } from '../components/Screen'
import { ReviewTag, SoonTag } from '../components/Tags'
import type { Scenario } from '../types'

const scenarios = scenarioData as Scenario[]

export function SpeakScreen() {
  return (
    <Screen kicker_fr="On discute ?" title="Hablar">
      <p className="lead">
        Elige un escenario y conversa con la tutora. Cada respuesta trae hasta 2 correcciones explicadas en español.
      </p>
      <ul className="scenario-grid">
        {scenarios.map((s) => (
          <li key={s.id} className="scenario" aria-disabled="true">
            <span className="scenario__icon" aria-hidden="true">
              {s.icon}
            </span>
            <span className="scenario__title">{s.title_es}</span>
            <span className="scenario__fr" lang="fr">
              {s.title_fr}
            </span>
          </li>
        ))}
      </ul>
      <div className="row-between">
        <SoonTag phase={2} />
        <ReviewTag status="pending" />
      </div>
      <p className="hint">
        Funcionará también sin IA ni conexión, con diálogos guiados. Botones previstos: micrófono 🎤 y “Pedir ayuda 💡”.
      </p>
    </Screen>
  )
}
