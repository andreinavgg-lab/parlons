import { describe, expect, it, vi } from 'vitest'
import { detectSupport, isFrenchVoice, loadFrenchVoices } from './support'

function fakeWindow(extra: Record<string, unknown>): Window {
  return { isSecureContext: true, navigator: {}, ...extra } as unknown as Window
}

describe('detectSupport', () => {
  it('detects the webkit-prefixed recognition used by Chrome', () => {
    const s = detectSupport(fakeWindow({ webkitSpeechRecognition: function () {} }))
    expect(s.speechRecognition).toBe(true)
  })

  it('reports missing recognition (Firefox)', () => {
    expect(detectSupport(fakeWindow({})).speechRecognition).toBe(false)
  })

  it('reports an insecure context (plain HTTP on a local IP)', () => {
    expect(detectSupport(fakeWindow({ isSecureContext: false })).secureContext).toBe(false)
  })
})

describe('isFrenchVoice', () => {
  it.each(['fr-FR', 'fr-CA', 'fr_FR', 'FR-fr'])('accepts %s', (lang) => {
    expect(isFrenchVoice({ lang })).toBe(true)
  })

  it('rejects other languages', () => {
    expect(isFrenchVoice({ lang: 'es-ES' })).toBe(false)
  })
})

describe('loadFrenchVoices', () => {
  const voice = (lang: string) => ({ lang }) as SpeechSynthesisVoice

  it('returns an empty list without a synthesis engine', async () => {
    await expect(loadFrenchVoices(undefined)).resolves.toEqual([])
  })

  it('returns French voices that are already loaded', async () => {
    const synth = { getVoices: () => [voice('es-ES'), voice('fr-FR')] } as unknown as SpeechSynthesis
    await expect(loadFrenchVoices(synth)).resolves.toHaveLength(1)
  })

  it('waits for voiceschanged when voices load late', async () => {
    let voices: SpeechSynthesisVoice[] = []
    let listener: (() => void) | undefined
    const synth = {
      getVoices: () => voices,
      addEventListener: (_: string, fn: () => void) => (listener = fn),
      removeEventListener: vi.fn(),
    } as unknown as SpeechSynthesis

    const pending = loadFrenchVoices(synth, 5000)
    voices = [voice('fr-FR')]
    listener?.()
    await expect(pending).resolves.toHaveLength(1)
  })

  it('gives up after the timeout when there is no French voice', async () => {
    vi.useFakeTimers()
    const synth = {
      getVoices: () => [voice('en-US')],
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as SpeechSynthesis
    const pending = loadFrenchVoices(synth, 100)
    vi.advanceTimersByTime(100)
    await expect(pending).resolves.toEqual([])
    vi.useRealTimers()
  })
})
