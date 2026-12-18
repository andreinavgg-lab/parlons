import { Screen } from '../components/Screen'
import { LightBadge, SoonTag } from '../components/Tags'

export function ListenScreen() {
  return (
    <Screen kicker_fr="Écoute et répète" title="Escucha y repite">
      <p className="lead">
        La app lee una frase en voz alta, tú la repites y cada palabra se marca según lo que reconoció el navegador.
      </p>

      <section className="block">
        <h2 className="block__title">Semáforo</h2>
        <ul className="light-legend">
          <li>
            <LightBadge score={92} /> <span>85 % o más</span>
          </li>
          <li>
            <LightBadge score={70} /> <span>de 60 % a 84 %</span>
          </li>
          <li>
            <LightBadge score={40} /> <span>menos de 60 %</span>
          </li>
        </ul>
      </section>

      <p className="notice" role="note">
        <span aria-hidden="true">ℹ️</span> Puntuación orientativa: el navegador reconoce palabras, no sonidos.
      </p>
      <SoonTag phase={1} />
    </Screen>
  )
}
