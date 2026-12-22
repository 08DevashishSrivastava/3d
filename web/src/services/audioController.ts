/**
 * Centralized audio controller shared by "Hear about me" and the Voice Assistant.
 * Guarantees only one audio source speaks at a time and supports immediate barge-in cancellation.
 */
import { speakAsMaleAssistant, stopSpeech } from './voice'

type StopListener = () => void

let currentAudio: HTMLAudioElement | null = null
let activeOwner: 'about' | 'assistant' | null = null
const stopListeners = new Set<StopListener>()

export function registerAudioStopListener(fn: StopListener): () => void {
  stopListeners.add(fn)
  return () => stopListeners.delete(fn)
}

export function stopAllAudio() {
  if (currentAudio) {
    try {
      currentAudio.pause()
      currentAudio.currentTime = 0
    } catch {
      // Ignore
    }
    currentAudio = null
  }
  stopSpeech()
  const prevOwner = activeOwner
  activeOwner = null
  if (prevOwner !== null) {
    stopListeners.forEach((fn) => fn())
  }
}

export function playAudioElement(
  audio: HTMLAudioElement,
  owner: 'about' | 'assistant',
  callbacks?: { onStart?: () => void; onEnd?: () => void; onError?: () => void }
) {
  // Always cancel any other active audio/speech first
  stopSpeech()
  if (currentAudio && currentAudio !== audio) {
    try {
      currentAudio.pause()
      currentAudio.currentTime = 0
    } catch {
      // Ignore
    }
  }
  currentAudio = audio
  activeOwner = owner
  if (audio.ended || (audio.duration && audio.currentTime >= audio.duration - 0.1)) {
    audio.currentTime = 0
  }
  callbacks?.onStart?.()
  audio.onended = () => {
    if (currentAudio === audio) {
      currentAudio = null
      activeOwner = null
    }
    callbacks?.onEnd?.()
  }
  audio.onerror = () => {
    if (currentAudio === audio) {
      currentAudio = null
      activeOwner = null
    }
    callbacks?.onError?.()
  }
  audio.play().catch(() => {
    if (currentAudio === audio) {
      currentAudio = null
      activeOwner = null
    }
    callbacks?.onError?.()
  })
}

export function speakWithController(
  text: string,
  callbacks?: { onStart?: () => void; onEnd?: () => void; onError?: () => void }
) {
  if (currentAudio) {
    try {
      currentAudio.pause()
      currentAudio.currentTime = 0
    } catch {
      // Ignore
    }
    currentAudio = null
  }
  activeOwner = 'assistant'
  speakAsMaleAssistant(text, {
    onStart: () => {
      activeOwner = 'assistant'
      callbacks?.onStart?.()
    },
    onEnd: () => {
      if (activeOwner === 'assistant') activeOwner = null
      callbacks?.onEnd?.()
    },
    onError: () => {
      if (activeOwner === 'assistant') activeOwner = null
      callbacks?.onError?.()
    },
  })
}
