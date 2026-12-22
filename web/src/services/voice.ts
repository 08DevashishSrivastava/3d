const MALE_VOICE_HINTS = [
  'guy online',
  'ryan online',
  'andrew online',
  'brian online',
  'christopher online',
  'eric online',
  'prabhat online',
  'google uk english male',
  'prabhat',
  'rishi',
  'guy',
  'ryan',
  'andrew',
  'brian',
  'christopher',
  'eric',
  'mark',
  'david',
  'daniel',
  'alex',
  'george',
  'james',
  'thomas',
  'oliver',
  'arthur',
  'male',
]

const FEMALE_VOICE_HINTS = [
  'zira',
  'aria',
  'jenny',
  'samantha',
  'hazel',
  'susan',
  'libby',
  'neerja',
  'heera',
  'victoria',
  'karen',
  'moira',
  'tessa',
  'fiona',
  'emma',
  'sonia',
  'natasha',
  'michelle',
  'ava',
  'clara',
  'google uk english female',
  'google us english',
  'female',
]

let cachedBestVoice: SpeechSynthesisVoice | null = null

function scoreMaleVoice(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase()
  const lang = v.lang.toLowerCase()
  if (!lang.startsWith('en')) return -1000
  if (FEMALE_VOICE_HINTS.some((h) => name.includes(h))) return -500

  let score = 0
  if (name.includes('natural') || name.includes('neural') || name.includes('online')) score += 45
  const hintIdx = MALE_VOICE_HINTS.findIndex((h) => name.includes(h))
  if (hintIdx !== -1) score += 80 - hintIdx
  if (lang === 'en-in') score += 12
  else if (lang === 'en-us' || lang === 'en-gb') score += 10
  return score
}

function cacheBestVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  const voices = window.speechSynthesis.getVoices()
  if (!voices || voices.length === 0) return

  const ranked = [...voices].sort((a, b) => scoreMaleVoice(b) - scoreMaleVoice(a))
  const best = ranked[0]
  if (best && scoreMaleVoice(best) > -100) {
    cachedBestVoice = best
    return
  }

  cachedBestVoice =
    voices.find(
      (v) =>
        v.lang.toLowerCase().startsWith('en') &&
        !FEMALE_VOICE_HINTS.some((h) => v.name.toLowerCase().includes(h))
    ) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    voices[0] ||
    null
}

// Preload immediately so clicking Play speaks with zero lookup delay
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  cacheBestVoice()
  window.speechSynthesis.addEventListener?.('voiceschanged', cacheBestVoice)
}

export function pickMaleVoice(): SpeechSynthesisVoice | null {
  if (!cachedBestVoice) cacheBestVoice()
  return cachedBestVoice
}

/**
 * Starts speaking synchronously on the user's click gesture with zero timer delay.
 * Only calls cancel() when speech is actually active/queued to avoid Chrome/Edge lag.
 */
export function speakAsMaleAssistant(
  text: string,
  callbacks?: {
    onStart?: () => void
    onEnd?: () => void
    onError?: () => void
  }
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    const synth = window.speechSynthesis
    if (synth.paused) {
      synth.resume()
    }
    if (synth.speaking || synth.pending) {
      synth.cancel()
    }
    const utter = new SpeechSynthesisUtterance(text)
    const voice = pickMaleVoice()
    if (voice) {
      utter.voice = voice
      utter.lang = voice.lang
    } else {
      utter.lang = 'en-US'
    }
    // Warm, calm, polite male delivery
    utter.pitch = 0.88
    utter.rate = 0.96
    utter.volume = 1.0
    if (callbacks?.onStart) utter.onstart = callbacks.onStart
    if (callbacks?.onEnd) utter.onend = callbacks.onEnd
    if (callbacks?.onError) utter.onerror = callbacks.onError
    synth.speak(utter)
  } catch {
    callbacks?.onError?.()
  }
}

export function stopSpeech() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel()
    }
  } catch {
    // Ignore
  }
}
