import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Screen } from '../components/Screen'
import { detectSupport, loadFrenchVoices } from '../platform/support'

function Check({ ok, label, help }: { ok: boolean | null; label: string; help: string }) {
  const icon = ok === null ? '⏳' : ok ? '✅' : '❌'
  const state = ok === null ? 'Comprobando…' : ok ? 'Sí' : 'No'
  return (
    <li className="check">
      <span aria-hidden="true">{icon}</span>
      <span className="check__text">
        <strong>
          {label}: {state}
        </strong>
        {ok === false && <span>{help}</span>}
      </span>
    </li>
  )
}

export function SettingsScreen() {
  const support = detectSupport()
  const [frenchVoice, setFrenchVoice] = useState<boolean | null>(null)

  useEffect(() => {
    let alive = true
    loadFrenchVoices().then((voices) => alive && setFrenchVoice(voices.length > 0))
    return () => {
      alive = false
    }
  }, [])

  return (
    <Screen
      kicker_fr="Réglages"
      title="Ajustes"
      action={
        <Link to="/" className="icon-button" aria-label="Volver al inicio">
          <span aria-hidden="true">←</span>
        </Link>
      }
    >
      <section className="block">
        <h2 className="block__title">Compatibilidad de este navegador</h2>
        <ul className="checks">
          <Check
            ok={support.secureContext}
            label="Conexión segura (HTTPS)"
            help="El micrófono y el modo sin conexión necesitan HTTPS. Abre la app desde su dirección publicada, no desde una IP local."
          />
          <Check
            ok={support.speechRecognition}
            label="Reconocimiento de voz"
            help="Usa Chrome en Android o en el escritorio. Firefox no lo admite y Safari en iOS lo admite solo en parte."
          />
          <Check
            ok={frenchVoice}
            label="Voz francesa instalada"
            help="No hay voz fr-FR. En Android: Ajustes › Sistema › Idiomas › Salida de texto a voz, e instala el francés."
          />
          <Check
            ok={support.serviceWorker}
            label="Modo sin conexión"
            help="Este navegador no permite instalar la app ni usarla sin conexión."
          />
        </ul>
      </section>

      <section className="block">
        <h2 className="block__title">Privacidad</h2>
        <ul className="privacy">
          <li>
            <span aria-hidden="true">📱</span> Tu progreso y tu vocabulario se guardan solo en este dispositivo. Sin cuentas
            ni analítica.
          </li>
          <li>
            <span aria-hidden="true">☁️</span> <strong>Audio:</strong> en Chrome, el reconocimiento de voz envía tu audio a
            servidores de Google para transcribirlo. No es un proceso local.
          </li>
          <li>
            <span aria-hidden="true">🤖</span> El tutor IA (Fase 2) enviará tus mensajes de texto al proveedor que elijas,
            salvo con Ollama en tu PC o en el modo sin IA.
          </li>
        </ul>
      </section>
    </Screen>
  )
}
