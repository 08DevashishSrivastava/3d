import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'
import type { ProjectCategory, ProjectItem } from '../data/projects'
import {
  createInitialContext,
  generateAssistantReply,
  type AssistantAction,
  type ConversationContext,
} from '../services/assistantEngine'
import { playAudioElement, speakWithController, stopAllAudio } from '../services/audioController'
import { BeetleBug, BeeBug, ButterflyBug, LadybugBug } from './DoodleBugs'

const ONBOARDING_KEY = 'devashish_voice_onboarding_dismissed_v1'

type AssistantState = 'IDLE' | 'LISTENING' | 'PROCESSING' | 'SPEAKING' | 'INTERRUPTED' | 'ERROR'

interface SpeechRecognitionLike {
  continuous: boolean
  interimResults: boolean
  lang: string
  onresult: ((ev: { results: ArrayLike<{ isFinal?: boolean } & ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: ((ev: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort?: () => void
}

function getSpeechRecognition(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as Record<string, unknown>
  return (w.SpeechRecognition || w.webkitSpeechRecognition || null) as (new () => SpeechRecognitionLike) | null
}

function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v3M9 21h6" />
    </svg>
  )
}

function ResumeDocIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h5" />
    </svg>
  )
}

function MailSmallIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  )
}

const STATUS_LABELS: Record<AssistantState, string> = {
  IDLE: 'Ready to listen',
  LISTENING: 'Listening to you...',
  PROCESSING: 'Understanding your question...',
  SPEAKING: 'Speaking...',
  INTERRUPTED: 'Interrupted',
  ERROR: 'Microphone unavailable — use text below',
}

export default function FloatingNav({
  projects: _projects,
  activeProject: _activeProject,
  onSelectCategory,
  onOpenProject,
  onOpenHire,
}: {
  projects: ProjectItem[]
  activeProject: ProjectItem | null
  onSelectCategory: (cat: ProjectCategory) => void
  onOpenProject: (p: ProjectItem) => void
  onOpenHire: () => void
}) {
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [state, setState] = useState<AssistantState>('IDLE')
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [reply, setReply] = useState('')
  const [followUps, setFollowUps] = useState<string[]>([
    'Tell me about your internships',
    'Tell me about your projects',
    'What is your CGPA?',
  ])
  const [textCmd, setTextCmd] = useState('')
  const [ctx, setCtx] = useState<ConversationContext>(() => createInitialContext())

  const ctxRef = useRef(ctx)
  ctxRef.current = ctx
  const recRef = useRef<SpeechRecognitionLike | null>(null)
  const listeningRef = useRef(false)
  const isSpeakingRef = useRef(false)
  const requestIdRef = useRef(0)
  const abortRef = useRef<AbortController | null>(null)
  const lastAudioTextRef = useRef<string>('')
  const safetyTimerRef = useRef<number | null>(null)
  const aboutAudioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio(`${import.meta.env.BASE_URL}audio/about-me.mp3`)
    audio.preload = 'auto'
    aboutAudioRef.current = audio
  }, [])

  // Show onboarding thought bubble once after ~3s for first-time visitors
  useEffect(() => {
    try {
      if (localStorage.getItem(ONBOARDING_KEY) === '1') return
    } catch {
      return
    }
    const t = window.setTimeout(() => setShowOnboarding(true), 3000)
    return () => window.clearTimeout(t)
  }, [])

  const dismissOnboarding = useCallback(() => {
    setShowOnboarding(false)
    try {
      localStorage.setItem(ONBOARDING_KEY, '1')
    } catch {
      // Ignore
    }
  }, [])

  const scrollToTarget = (target: string) => {
    if (target === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (target === 'down') {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' })
      return
    }
    const el = document.querySelector(target)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Immediate barge-in cancellation: stops speech, aborts pending fetch, clears timers
  const cancelActiveTurn = useCallback(() => {
    requestIdRef.current += 1
    if (abortRef.current) {
      abortRef.current.abort()
      abortRef.current = null
    }
    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current)
      safetyTimerRef.current = null
    }
    stopAllAudio()
    isSpeakingRef.current = false
  }, [])

  const stopRecognition = useCallback(() => {
    listeningRef.current = false
    const rec = recRef.current
    recRef.current = null
    if (rec) {
      try {
        rec.onresult = null
        rec.onerror = null
        rec.onend = null
        rec.abort ? rec.abort() : rec.stop()
      } catch {
        // Ignore
      }
    }
  }, [])

  const stopEverything = useCallback(() => {
    cancelActiveTurn()
    stopRecognition()
    setState('IDLE')
  }, [cancelActiveTurn, stopRecognition])

  const executeActions = useCallback(
    (actions: AssistantAction[]) => {
      for (const act of actions) {
        if (act.type === 'scroll' && act.target) scrollToTarget(act.target)
        else if (act.type === 'filter' && act.category) onSelectCategory(act.category)
        else if (act.type === 'open_project' && act.project) onOpenProject(act.project)
        else if (act.type === 'open_url' && act.target) window.open(act.target, '_blank', 'noopener,noreferrer')
        else if (act.type === 'open_hire') onOpenHire()
        else if (act.type === 'download_resume') {
          const a = document.createElement('a')
          a.href = `${import.meta.env.BASE_URL}resume/Devashish_Srivastava_Resume.pdf`
          a.download = 'Devashish_Srivastava_Resume.pdf'
          a.click()
        } else if (act.type === 'stop') {
          stopEverything()
        }
      }
    },
    [onOpenHire, onOpenProject, onSelectCategory, stopEverything]
  )

  const speakResponse = useCallback(
    (text: string, reqId: number, useAboutMp3 = false) => {
      if (reqId !== requestIdRef.current) return
      lastAudioTextRef.current = text
      isSpeakingRef.current = true
      setState('SPEAKING')

      const finish = () => {
        if (reqId !== requestIdRef.current) return
        if (safetyTimerRef.current) {
          window.clearTimeout(safetyTimerRef.current)
          safetyTimerRef.current = null
        }
        window.setTimeout(() => {
          if (reqId !== requestIdRef.current) return
          isSpeakingRef.current = false
          setState(listeningRef.current ? 'LISTENING' : 'IDLE')
        }, 280)
      }

      const safetyMs = Math.min(18000, Math.max(3500, text.length * 80))
      safetyTimerRef.current = window.setTimeout(finish, safetyMs)

      if (useAboutMp3 && aboutAudioRef.current) {
        playAudioElement(aboutAudioRef.current, 'assistant', {
          onStart: () => {
            if (reqId !== requestIdRef.current) stopAllAudio()
          },
          onEnd: finish,
          onError: () => {
            if (reqId !== requestIdRef.current) return
            speakWithController(text, { onEnd: finish, onError: finish })
          },
        })
        return
      }

      speakWithController(text, {
        onStart: () => {
          if (reqId !== requestIdRef.current) stopAllAudio()
        },
        onEnd: finish,
        onError: finish,
      })
    },
    []
  )

  const processQuery = useCallback(
    async (raw: string) => {
      const cleaned = raw.trim()
      if (!cleaned) return
      cancelActiveTurn()
      const myReqId = requestIdRef.current
      const controller = new AbortController()
      abortRef.current = controller

      setTranscript(cleaned)
      setState('PROCESSING')
      setAssistantOpen(true)

      const result = await generateAssistantReply(cleaned, ctxRef.current, controller.signal)
      // Discard stale response if user interrupted or sent a newer query
      if (myReqId !== requestIdRef.current || controller.signal.aborted) return

      setCtx(result.nextContext)
      setReply(result.text)
      setFollowUps(result.followUps)
      executeActions(result.actions)

      const stopped = result.actions.some((a) => a.type === 'stop')
      if (!stopped) {
        speakResponse(result.text, myReqId, result.useAboutMp3)
      }
    },
    [cancelActiveTurn, executeActions, speakResponse]
  )

  const processQueryRef = useRef(processQuery)
  processQueryRef.current = processQuery

  const startListening = useCallback(() => {
    dismissOnboarding()
    setAssistantOpen(true)
    // Barge-in: immediately interrupt any current speech or pending generation
    const wasActive = isSpeakingRef.current || abortRef.current !== null
    cancelActiveTurn()
    if (wasActive) setState('INTERRUPTED')

    const SR = getSpeechRecognition()
    if (!SR) {
      setState('ERROR')
      setReply('Voice recognition requires Chrome or Edge. Please type your question below.')
      return
    }

    stopRecognition()
    try {
      const rec = new SR()
      rec.continuous = true
      rec.interimResults = false
      rec.lang = 'en-IN'
      rec.onresult = (ev) => {
        // Ignore own synthesized speech echo
        if (isSpeakingRef.current) return
        const last = ev.results[ev.results.length - 1]
        const text = last?.[0]?.transcript || ''
        if (text) processQueryRef.current(text)
      }
      rec.onerror = (ev) => {
        if (ev.error === 'not-allowed') {
          setState('ERROR')
          setReply('Microphone permission denied. You can ask questions using the text box below.')
        } else if (ev.error === 'no-speech') {
          setReply('No speech detected. Please try again or type below.')
        } else {
          setState('ERROR')
        }
        stopRecognition()
      }
      rec.onend = () => {
        if (listeningRef.current) {
          try {
            rec.start()
          } catch {
            stopRecognition()
            setState('IDLE')
          }
        }
      }
      recRef.current = rec
      listeningRef.current = true
      setState('LISTENING')
      setReply('Listening — ask about internships, projects, skills, education, or say "show works".')
      rec.start()
    } catch {
      setState('ERROR')
      setReply('Could not start microphone. Please type your question below.')
      stopRecognition()
    }
  }, [cancelActiveTurn, dismissOnboarding, stopRecognition])

  const handleMicClick = () => {
    // If speaking or processing, clicking mic IMMEDIATELY interrupts and listens to the new command
    if (state === 'SPEAKING' || state === 'PROCESSING') {
      startListening()
      return
    }
    if (listeningRef.current) {
      stopEverything()
    } else {
      startListening()
    }
  }

  const handleSubmitText = (e: React.FormEvent) => {
    e.preventDefault()
    if (!textCmd.trim()) return
    const q = textCmd
    setTextCmd('')
    processQuery(q)
  }

  const handleReplay = () => {
    if (!lastAudioTextRef.current) return
    cancelActiveTurn()
    speakResponse(lastAudioTextRef.current, requestIdRef.current)
  }

  const handleClear = () => {
    cancelActiveTurn()
    setCtx(createInitialContext())
    setTranscript('')
    setReply('Conversation cleared. Ask me anything about Devashish!')
    setFollowUps(['Tell me about your internships', 'Tell me about your projects', 'What is your CGPA?'])
    setState(listeningRef.current ? 'LISTENING' : 'IDLE')
  }

  useEffect(() => {
    return () => {
      cancelActiveTurn()
      stopRecognition()
    }
  }, [cancelActiveTurn, stopRecognition])

  return (
    <div className="fnav-root">
      <nav className="fnav-bar" aria-label="Primary portfolio navigation">
        <a
          className="fnav-pill"
          href={`${import.meta.env.BASE_URL}resume/Devashish_Srivastava_Resume.pdf`}
          download="Devashish_Srivastava_Resume.pdf"
        >
          <ResumeDocIcon />
          <span>Résumé</span>
        </a>

        <button type="button" className="fnav-pill is-hire" onClick={() => scrollToTarget('#contact')}>
          <LadybugBug className="hire-bug" />
          <MailSmallIcon />
          <span>Hire me</span>
        </button>

        <div className="fnav-mic-wrap">
          <button
            className={`fnav-icon-btn${state === 'LISTENING' || state === 'SPEAKING' ? ' is-listening' : ''}`}
            onClick={handleMicClick}
            aria-label={state === 'LISTENING' ? 'Stop listening' : 'Talk to AI assistant'}
            title="AI Voice Assistant"
          >
            <MicIcon />
          </button>

          <AnimatePresence>
            {showOnboarding && (
              <motion.div
                className="voice-bubble"
                role="dialog"
                aria-label="Voice assistant onboarding"
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.28 }}
              >
                <span className="vb-dot vb-dot-1" aria-hidden="true" />
                <span className="vb-dot vb-dot-2" aria-hidden="true" />
                <span className="vb-dot vb-dot-3" aria-hidden="true" />
                <BeetleBug className="vb-mascot" />
                <ButterflyBug className="vb-butterfly" />
                <BeeBug className="vb-bee" />
                <button className="vb-close" onClick={dismissOnboarding} aria-label="Close voice assistant tip">
                  ✕
                </button>

                <h3 className="vb-heading">Bored from scrolling?</h3>
                <p className="vb-sub">Try this: talk to the page!</p>

                <ol className="vb-steps">
                  <li>
                    <span className="vb-num">1</span>
                    <span>
                      <strong>Step 1:</strong> Tap the <strong>mic</strong> to enable voice interaction.
                    </span>
                  </li>
                  <li>
                    <span className="vb-num">2</span>
                    <div className="vb-cmds-wrap">
                      <span><strong>Step 2:</strong> Try saying:</span>
                      <div className="vb-cmds">
                        {['show projects', 'hire me', 'show works', 'next', 'top', 'hear about me'].map((ex) => (
                          <button
                            key={ex}
                            type="button"
                            className="vb-cmd-chip"
                            onClick={() => {
                              dismissOnboarding()
                              processQuery(ex)
                            }}
                          >
                            &ldquo;{ex}&rdquo;
                          </button>
                        ))}
                      </div>
                    </div>
                  </li>
                  <li>
                    <span className="vb-num">3</span>
                    <span>
                      <strong>Step 3:</strong> Say <strong>&ldquo;Stop&rdquo;</strong> to turn off the microphone.
                    </span>
                  </li>
                </ol>

                <div className="vb-actions">
                  <button className="vb-btn-primary" onClick={startListening}>
                    Try it now
                  </button>
                  <button className="vb-btn-secondary" onClick={dismissOnboarding}>
                    Later
                  </button>
                </div>
                <p className="vb-note">Chrome &amp; Edge for mic · Text fallback available anytime</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <a
          className="fnav-icon-btn"
          href="https://github.com/08DevashishSrivastava"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <GitHubIcon />
        </a>

        <a
          className="fnav-icon-btn"
          href="https://www.linkedin.com/in/devashish-srivastava-844423313"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <LinkedInIcon />
        </a>
      </nav>

      <AnimatePresence>
        {assistantOpen && (
          <motion.div
            className="va-panel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="va-status-row">
              <span className={`va-indicator${state === 'LISTENING' || state === 'SPEAKING' ? ' is-live' : ''}`} />
              <span className="va-status-text">
                {STATUS_LABELS[state]}
                {transcript ? ` · "${transcript}"` : ''}
              </span>
              <button
                className="va-close"
                onClick={() => {
                  stopEverything()
                  setAssistantOpen(false)
                }}
                aria-label="Close assistant panel"
              >
                ✕
              </button>
            </div>

            {reply && <p className="va-reply">{reply}</p>}

            <div className="va-controls">
              {(state === 'SPEAKING' || state === 'PROCESSING') && (
                <button type="button" className="va-ctrl-btn" onClick={startListening}>
                  Interrupt
                </button>
              )}
              <button type="button" className="va-ctrl-btn" onClick={stopEverything}>
                Stop
              </button>
              <button type="button" className="va-ctrl-btn" onClick={handleReplay} disabled={!lastAudioTextRef.current}>
                Replay
              </button>
              <button type="button" className="va-ctrl-btn" onClick={handleClear}>
                Clear
              </button>
            </div>

            {followUps.length > 0 && (
              <div className="va-followups">
                {followUps.map((f) => (
                  <button key={f} type="button" className="va-chip" onClick={() => processQuery(f)}>
                    {f}
                  </button>
                ))}
              </div>
            )}

            <form className="va-form" onSubmit={handleSubmitText}>
              <input
                type="text"
                className="va-input"
                value={textCmd}
                onChange={(e) => setTextCmd(e.target.value)}
                placeholder='Ask anything (e.g. "How does Caption AI work?")...'
              />
              <button type="submit" className="va-send">
                Ask
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
