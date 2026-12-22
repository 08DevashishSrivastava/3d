import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import * as THREE from 'three'
import Scene from './scene/Scene'
import NoiseOverlay from './ui/NoiseOverlay'
import Resume from './ui/Resume'
import Works from './ui/Works'
import ProjectsGrid from './ui/ProjectsGrid'
import ContactSection from './ui/ContactSection'
import FloatingNav from './ui/FloatingNav'
import HireModal from './ui/HireModal'
import LoadingScreen from './ui/LoadingScreen'
import { useStore } from './store'
import { VERIFIED_PROJECTS, type ProjectCategory, type ProjectItem } from './data/projects'
import { syncProjectsWithGitHub } from './services/github'
import { playAudioElement, registerAudioStopListener, speakWithController, stopAllAudio } from './services/audioController'
import { BeetleBug, BeeBug, ButterflyBug, LadybugBug } from './ui/DoodleBugs'

function Backdrop() {
  // 点击空白处收起详情
  const setActive = useStore((s) => s.setActive)
  return (
    <mesh position={[0, 0, -40]} onClick={() => setActive(null)}>
      <planeGeometry args={[600, 300]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

type Lang = 'en' | 'zh'

const ABOUT_SPOKEN_TEXT =
  "Hello, I'm Devashish Srivastava, a Software Developer specializing in Generative AI, LLMs, RAG, and Machine Learning. I build intelligent applications and scalable backend systems, combining software engineering with artificial intelligence to solve real-world challenges."

const COPY = {
  en: {
    title: 'About Devashish',
  },
  zh: {
    title: 'About Devashish',
  },
}

const WAVE_HEIGHTS = [4, 7, 11, 8, 13, 6, 10, 14, 7, 12, 9, 5, 11, 8, 13, 6, 9, 4]

function HearAboutMeButton() {
  const [speaking, setSpeaking] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio(`${import.meta.env.BASE_URL}audio/about-me.mp3`)
    audio.preload = 'auto'
    audio.load()
    audioRef.current = audio
    const unsub = registerAudioStopListener(() => setSpeaking(false))
    return () => {
      unsub()
      audio.pause()
      audio.currentTime = 0
      stopAllAudio()
    }
  }, [])

  const toggleSpeech = () => {
    const audio = audioRef.current
    if (speaking) {
      stopAllAudio()
      setSpeaking(false)
      return
    }
    if (audio) {
      playAudioElement(audio, 'about', {
        onStart: () => setSpeaking(true),
        onEnd: () => setSpeaking(false),
        onError: () => {
          speakWithController(ABOUT_SPOKEN_TEXT, {
            onStart: () => setSpeaking(true),
            onEnd: () => setSpeaking(false),
            onError: () => setSpeaking(false),
          })
        },
      })
    } else {
      speakWithController(ABOUT_SPOKEN_TEXT, {
        onStart: () => setSpeaking(true),
        onEnd: () => setSpeaking(false),
        onError: () => setSpeaking(false),
      })
    }
  }

  return (
    <button
      type="button"
      className={`hear-btn${speaking ? ' is-playing' : ''}`}
      onClick={toggleSpeech}
      aria-label={speaking ? 'Pause introduction narration' : 'Hear about me'}
      aria-pressed={speaking}
    >
      <span className="hear-bugs" aria-hidden="true">
        <LadybugBug className="hear-bug-1" />
        <BeetleBug className="hear-bug-2" />
      </span>
      <span className="hear-play" aria-hidden="true">
        {speaking ? (
          <svg viewBox="0 0 16 16" fill="currentColor">
            <rect x="4" y="3" width="3" height="10" rx="1" />
            <rect x="9" y="3" width="3" height="10" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" fill="currentColor">
            <path d="M5 3.4a.6.6 0 0 1 .9-.52l7.4 4.6a.6.6 0 0 1 0 1.04l-7.4 4.6A.6.6 0 0 1 5 12.6V3.4z" />
          </svg>
        )}
      </span>
      <span className="hear-wave" aria-hidden="true">
        {WAVE_HEIGHTS.map((h, i) => (
          <span
            key={i}
            className="hear-bar"
            style={{
              height: speaking ? `${h}px` : '3px',
              animationDelay: `${(i % 6) * 0.12}s`,
            }}
          />
        ))}
      </span>
      <span className="hear-label">{speaking ? 'Pause' : 'Hear about me'}</span>
    </button>
  )
}

function Hero({ lang, cueOpacity }: { lang: Lang; cueOpacity: MotionValue<number> }) {
  const { title } = COPY[lang]
  const { scrollY } = useScroll()
  // Keep text 100% opaque and razor-sharp at scrollY=0; fade smoothly only after user scrolls.
  const opacity = useTransform(scrollY, [0, 260], [1, 0])
  const titleY = useTransform(scrollY, [0, 320], [0, -70])
  const bodyY = useTransform(scrollY, [0, 320], [0, -38])
  const titleSpacing = useTransform(scrollY, [0, 320], ['0.01em', '0.18em'])
  return (
    <section className="hero">
      <motion.div
        className="about"
        lang={lang}
        style={{ opacity }}
      >
        <div className="about-intro">
          <motion.h1 className="about-title" style={{ y: titleY, letterSpacing: titleSpacing }}>
            {title}
          </motion.h1>
          <motion.p className="about-body" style={{ y: bodyY }}>
            I&apos;m Devashish — a{' '}
            <span className="about-hl">Software Developer</span> passionate about{' '}
            <span className="about-hl">Generative AI, LLMs &amp; RAG.</span> I build with{' '}
            <span className="about-hl">Python, FastAPI, Node.js and LangChain,</span> focusing on{' '}
            <span className="about-hl">AI-powered applications</span> and{' '}
            <span className="about-hl">scalable backend systems.</span> I enjoy turning complex ideas
            into reliable, real-world products.
          </motion.p>
          <motion.div className="about-hear-wrap" style={{ y: bodyY }}>
            <HearAboutMeButton />
          </motion.div>
        </div>
      </motion.div>
      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">{lang === 'en' ? 'SCROLL' : '向下滚动'}</span>
        <span className="scroll-cue-track">
          <span className="scroll-cue-dot" />
        </span>
      </motion.div>
    </section>
  )
}

function LangToggle({ lang, onToggle }: { lang: Lang; onToggle: () => void }) {
  return (
    <button className="lang-toggle" onClick={onToggle} aria-label="切换语言 / Switch language">
      {lang === 'en' ? '中文' : 'EN'}
    </button>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [projects, setProjects] = useState<ProjectItem[]>(VERIFIED_PROJECTS)
  const [projectsLoading, setProjectsLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All')
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const [hireOpen, setHireOpen] = useState(false)

  useEffect(() => {
    const onVisibility = () => {
      document.documentElement.classList.toggle('tab-hidden', document.hidden)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    let alive = true
    syncProjectsWithGitHub().then((res) => {
      if (!alive) return
      setProjects(res.projects)
      setProjectsLoading(false)
    })
    return () => {
      alive = false
    }
  }, [])
  const { scrollY } = useScroll()
  // 作品区蒙层：以作品区顶部从视口底进入到视口中部的进度，驱动 3D 渐暗 + 模糊
  const worksRef = useRef(null)
  const { scrollYProgress: worksProgress } = useScroll({
    target: worksRef,
    offset: ['start end', 'start center'],
  })
  const fogBg = useTransform(
    worksProgress,
    [0, 1],
    ['rgba(8, 11, 18, 0)', 'rgba(8, 11, 18, 0.41)'] // 压暗减半（原 0.82）
  )
  const fogBlur = useTransform(worksProgress, [0, 1], ['blur(0px)', 'blur(10px)'])
  // 滚动渐暗：离开首屏后压暗 3D 场景，保证履历文字可读
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.4])
  // 首屏滚动提示随之淡出
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  // 首屏底部渐变底色：开始滑动后淡出
  const heroGradientOpacity = useTransform(scrollY, [0, 240], [1, 0])
  // 磨砂右轨：进入履历区后淡入（首屏不磨砂）
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1])
  // 首屏装饰画框/角标：滚动后淡出
  const heroChromeOpacity = useTransform(scrollY, [0, 280], [1, 0])

  return (
    <>
      {/* 加载遮罩：模型全部加载完成前覆盖全屏，完成后淡出 */}
      <LoadingScreen />

      {/* 固定的 3D 背景 */}
      <div className="scene-bg">
        <Canvas
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }}
          gl={{ antialias: false, stencil: false, depth: true, toneMapping: THREE.ACESFilmicToneMapping }}
        >
          <color attach="background" args={['#0a0e16']} />
          <Suspense fallback={null}>
            <Backdrop />
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* 滚动渐暗蒙层 */}
      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />

      {/* 作品区固定蒙层：仅压暗（减半），模糊先注释掉 */}
      <motion.div
        className="stage-fog"
        style={{ background: fogBg /* , backdropFilter: fogBlur, WebkitBackdropFilter: fogBlur */ }}
        aria-hidden="true"
      />

      {/* 固定磨砂右轨（进入履历区淡入） */}
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />

      {/* 首屏底部渐变底色，滚动后淡出 —— 暂时注释查看效果 */}
      {/* <motion.div
        className="hero-gradient"
        style={{ opacity: heroGradientOpacity }}
        aria-hidden="true"
      /> */}

      {/* 中英切换暂时隐藏，默认中文 */}
      {/* <LangToggle lang={lang} onToggle={() => setLang((l) => (l === 'en' ? 'zh' : 'en'))} /> */}

      {/* 首屏装饰：发丝内框 + 四角定位标 + 角标元数据（随滚动淡出） */}
      <motion.div className="hero-chrome" style={{ opacity: heroChromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span>
        <span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span>
        <span className="hero-mark br">+</span>
        <div className="hero-meta hm-tl">
          <span className="hm-name">Devashish Srivastava</span>
          <span>Software Developer</span>
        </div>
        <div className="hero-meta hm-tr" style={{ display: 'none' }}>Portfolio — 2026</div>
        <div className="hero-meta hm-bl">GenAI · LLMs · Full-Stack</div>
        <div className="hero-meta hm-right">Greater Noida, India</div>
      </motion.div>

      {/* 全屏胶片噪点蒙层（multiply 混合） */}
      <NoiseOverlay />

      <div className="ambient-bugs" aria-hidden="true">
        <ButterflyBug className="ambient-butterfly" />
        <BeeBug className="ambient-bee" />
      </div>

      <FloatingNav
        projects={projects}
        activeProject={activeProject}
        onSelectCategory={setSelectedCategory}
        onOpenProject={setActiveProject}
        onOpenHire={() => setHireOpen(true)}
      />

      {/* 可滚动内容 */}
      <main className="content">
        <Hero lang={lang} cueOpacity={cueOpacity} />
        <Resume lang={lang} />
        <Works lang={lang} innerRef={worksRef} />
        <ProjectsGrid
          projects={projects}
          loading={projectsLoading}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          activeProject={activeProject}
          onOpenProject={setActiveProject}
          onCloseProject={() => setActiveProject(null)}
        />
        <ContactSection onOpenHire={() => setHireOpen(true)} />
      </main>
      <HireModal open={hireOpen} onClose={() => setHireOpen(false)} />
    </>
  )
}
