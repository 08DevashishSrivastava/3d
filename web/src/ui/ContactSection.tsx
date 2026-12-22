import { motion } from 'framer-motion'
import { GitHubIcon, LinkedInIcon, MailIcon } from './SocialIcons'

const EASE = [0.22, 1, 0.36, 1]

export default function ContactSection({ onOpenHire }: { onOpenHire: () => void }) {
  const scrollToResume = () => {
    const el = document.querySelector('.resume')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="contact" className="ct-section" aria-label="Contact Devashish Srivastava">
      <motion.div
        className="ct-inner"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <span className="ct-eyebrow">CONTACT</span>
        <h2 className="ct-heading">
          Let&apos;s build something
          <br />
          together.
        </h2>
        <p className="ct-sub">
          I&apos;m a Software Developer working on Generative AI, LLMs, RAG systems and
          scalable full-stack products. Hiring or have a project in mind? Get in touch.
        </p>

        <div className="ct-actions">
          <button type="button" className="ct-btn is-primary" onClick={onOpenHire}>
            Hire me
          </button>
          <button type="button" className="ct-btn" onClick={scrollToResume}>
            View résumé
          </button>
          <a
            className="ct-btn"
            href={`${import.meta.env.BASE_URL}resume/Devashish_Srivastava_Resume.pdf`}
            download="Devashish_Srivastava_Resume.pdf"
          >
            Download PDF
          </a>
        </div>

        <p className="ct-note">Fastest way to reach me: LinkedIn.</p>

        <div className="ct-socials">
          <a
            className="ct-social-pill"
            href="https://github.com/08DevashishSrivastava"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon />
            <span>GitHub</span>
          </a>
          <a
            className="ct-social-pill"
            href="https://www.linkedin.com/in/devashish-srivastava-844423313"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon />
            <span>LinkedIn</span>
          </a>
          <a className="ct-social-pill" href="mailto:devashishsri08@gmail.com">
            <MailIcon />
            <span>Email</span>
          </a>
        </div>

        <div className="ct-location">BASED IN GREATER NOIDA, INDIA</div>
      </motion.div>
    </section>
  )
}
