import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GitHubIcon, LinkedInIcon, MailIcon } from './SocialIcons'

const EASE = [0.22, 1, 0.36, 1]
const EMAIL = 'devashishsri08@gmail.com'
const PHONE = '+91-8726285535'

export default function HireModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback
    }
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'a visitor'}`
    )
    const body = encodeURIComponent(
      `Name: ${name.trim() || '-'}\nEmail: ${email.trim() || '-'}\n\n${message.trim()}`
    )
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="hm-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
          />
          <div className="hm-wrap">
            <motion.div
              className="hm-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Hire Devashish Srivastava"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: EASE }}
            >
            <button className="hm-close" onClick={onClose} aria-label="Close contact dialog">
              ✕
            </button>

            <span className="hm-eyebrow">HIRE ME</span>
            <h3 className="hm-title">Send a message</h3>
            <p className="hm-sub">
              Open for Software Developer, GenAI, LLM &amp; Full-Stack roles or freelance projects.
            </p>

            {sent ? (
              <div className="hm-sent">
                <p>Your email client should open with your message ready to send!</p>
                <button
                  type="button"
                  className="hm-btn-primary"
                  onClick={() => {
                    setSent(false)
                    setName('')
                    setEmail('')
                    setMessage('')
                    onClose()
                  }}
                >
                  Done
                </button>
              </div>
            ) : (
              <form className="hm-form" onSubmit={onSubmit}>
                <input
                  type="text"
                  className="hm-input"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  type="email"
                  className="hm-input"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <textarea
                  className="hm-input hm-textarea"
                  placeholder="Tell me about the role or project..."
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
                <button type="submit" className="hm-btn-primary">
                  Send message ↗
                </button>
              </form>
            )}

            <div className="hm-divider" />

            <div className="hm-quick">
              <button type="button" className="hm-pill" onClick={copyEmail}>
                <MailIcon />
                <span>{copied ? 'Copied email!' : EMAIL}</span>
              </button>
              <a
                className="hm-pill"
                href={`https://wa.me/918726285535`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>WhatsApp · {PHONE}</span>
              </a>
              <a
                className="hm-pill"
                href="https://www.linkedin.com/in/devashish-srivastava-844423313"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
              <a
                className="hm-pill"
                href="https://github.com/08DevashishSrivastava"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
            </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
