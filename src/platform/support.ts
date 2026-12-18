// Feature detection for the browser capabilities the app depends on.

export interface PlatformSupport {
  /** HTTPS or localhost: required by the microphone and the service worker. */
  secureContext: boolean
  /** Web Speech API recognition (Chrome only; missing in Firefox, partial in iOS Safari). */
  speechRecognition: boolean
  /** Text-to-speech engine. */
  speechSynthesis: boolean
  serviceWorker: boolean
}

type SpeechWindow = Window & {
  SpeechRecognition?: unknown
  webkitSpeechRecognition?: unknown
}

export function detectSupport(win: Window = window): PlatformSupport {
  const w = win as SpeechWindow
  return {
    secureContext: Boolean(win.isSecureContext),
    speechRecognition: Boolean(w.SpeechRecognition ?? w.webkitSpeechRecognition),
    speechSynthesis: 'speechSynthesis' in win,
    serviceWorker: 'serviceWorker' in win.navigator,
  }
}

export function isFrenchVoice(voice: Pick<SpeechSynthesisVoice, 'lang'>): boolean {
  return voice.lang.toLowerCase().replace('_', '-').startsWith('fr')
}

/**
 * Resolves the French voices installed on the device.
 * Chrome loads voices asynchronously, so wait for `voiceschanged` (with a timeout).
 */
export function loadFrenchVoices(
  synth: SpeechSynthesis | undefined = typeof window !== 'undefined' ? window.speechSynthesis : undefined,
  timeoutMs = 1500,
): Promise<SpeechSynthesisVoice[]> {
  if (!synth) return Promise.resolve([])
  const pick = () => synth.getVoices().filter(isFrenchVoice)
  const now = pick()
  if (now.length > 0) return Promise.resolve(now)

  return new Promise((resolve) => {
    const done = () => {
      clearTimeout(timer)
      synth.removeEventListener('voiceschanged', done)
      resolve(pick())
    }
    const timer = setTimeout(done, timeoutMs)
    synth.addEventListener('voiceschanged', done)
  })
}
