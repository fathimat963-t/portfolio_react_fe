import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import {
  FaDownload,
  FaGithub,
  FaLinkedinIn,
  FaArrowDown,
} from 'react-icons/fa'
import {
  SiBootstrap,
  SiCss,
  SiExpress,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si'
import { PERSONAL_INFO } from '../../data/portfolioData'
import SceneLoader from '../ui/SceneLoader'

const PortraitScene = lazy(() => import('../canvas/PortraitScene'))

const portraitTechBadges = [
  {
    name: 'React.js',
    icon: SiReact,
    color: 'text-cyan-300',
    placement: 'left-[20%] top-[8%] -translate-x-1/2 -translate-y-1/2',
    delay: 0,
    duration: 4.8,
  },
  {
    name: 'MongoDB',
    icon: SiMongodb,
    color: 'text-emerald-300',
    placement: 'right-[20%] top-[8%] translate-x-1/2 -translate-y-1/2',
    delay: 0.7,
    duration: 5.4,
  },
  {
    name: 'GitHub',
    icon: SiGithub,
    color: 'text-violet-200',
    placement: 'left-[5%] top-[32%] -translate-x-1/2 -translate-y-1/2',
    delay: 1.1,
    duration: 5.1,
  },
  {
    name: 'JavaScript',
    icon: SiJavascript,
    color: 'text-yellow-300',
    placement: 'right-[5%] top-[32%] translate-x-1/2 -translate-y-1/2',
    delay: 0.4,
    duration: 4.6,
  },
  {
    name: 'HTML',
    icon: SiHtml5,
    color: 'text-orange-300',
    placement: 'left-1/2 top-[2%] -translate-x-1/2 -translate-y-1/2',
    delay: 0.2,
    duration: 5.2,
  },
  {
    name: 'CSS',
    icon: SiCss,
    color: 'text-sky-300',
    placement: 'right-[5%] top-[68%] translate-x-1/2 -translate-y-1/2',
    delay: 0.8,
    duration: 5,
  },
  {
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
    color: 'text-cyan-300',
    placement: 'left-[20%] bottom-[8%] -translate-x-1/2 translate-y-1/2',
    delay: 1,
    duration: 5.3,
  },
  {
    name: 'Node.js',
    icon: SiNodedotjs,
    color: 'text-green-300',
    placement: 'right-[20%] bottom-[8%] translate-x-1/2 translate-y-1/2',
    delay: 0.6,
    duration: 4.9,
  },
  {
    name: 'Bootstrap',
    icon: SiBootstrap,
    color: 'text-violet-300',
    placement: 'left-[5%] top-[68%] -translate-x-1/2 -translate-y-1/2',
    delay: 0.9,
    duration: 5.2,
  },
  {
    name: 'Express.js',
    icon: SiExpress,
    color: 'text-slate-200',
    placement: 'left-1/2 bottom-[2%] -translate-x-1/2 translate-y-1/2',
    delay: 1.3,
    duration: 5.5,
  },
]

const containerVariants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      x: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

const typingContainerVariants = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.65, staggerChildren: 0.085 },
  },
}

const typingLetterVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
}

export default function Hero() {
  const displayName = PERSONAL_INFO.name.replace(/\s+/, '.')

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden"
    >
      {/* Subtle decorative grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)] opacity-60"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Intro Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Status Pill */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-400/25 backdrop-blur-md mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs font-mono tracking-[0.14em] uppercase text-violet-200">
                Open to Developer Opportunities
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.08]"
            >
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                Hi, I&apos;m{' '}
              </motion.span>
              <motion.span
                aria-label={displayName}
                initial={{ opacity: 0, x: -56 }}
                animate={{ opacity: 1, x: 0, y: [0, -4, 0] }}
                transition={{
                  opacity: { duration: 0.4, delay: 0.55 },
                  x: { duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.55 },
                  y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.6 },
                }}
                className="block bg-gradient-to-r from-violet-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(217,70,239,0.25)] sm:ml-2 sm:inline"
              >
                <motion.span
                  initial="hidden"
                  animate="visible"
                  variants={typingContainerVariants}
                  aria-hidden="true"
                >
                  {displayName.split('').map((character, index) => (
                    <motion.span
                      key={`${character}-${index}`}
                      variants={typingLetterVariants}
                      className="inline-block"
                    >
                      {character === ' ' ? '\u00a0' : character}
                    </motion.span>
                  ))}
                </motion.span>
              </motion.span>
            </motion.h1>

            {/* Role */}
            <motion.div
              variants={itemVariants}
              className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
            >
              <span className="flex flex-wrap justify-center gap-x-[0.32em] text-xl sm:text-2xl font-display font-semibold text-slate-200 lg:justify-start">
                {PERSONAL_INFO.role.split(' ').map((word, index) => (
                  <motion.span
                    key={`${word}-${index}`}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.9 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-violet-400" />
              <span className="text-xs font-mono uppercase tracking-[0.14em] px-2.5 py-1 rounded-md bg-blue-500/15 border border-blue-400/25 text-sky-300">
                Math + Code
              </span>
            </motion.div>

            {/* Short Professional Intro */}
            <motion.p
              variants={itemVariants}
              className="mt-5 text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl"
            >
              {PERSONAL_INFO.intro}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a
                href={PERSONAL_INFO.cvUrl}
                download="Fathima_T_CV.pdf"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-white btn-primary"
              >
                <FaDownload className="w-4 h-4" />
                Download CV
              </a>

            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex items-center gap-4"
            >
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-slate-500">
                Connect
              </span>
              <span className="w-8 h-px bg-slate-700" />
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Fathima T on GitHub"
                  className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm text-slate-300 bg-white/[0.04] border border-white/[0.1] hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white transition-all"
                >
                  <FaGithub className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="hidden sm:inline font-medium">GitHub</span>
                </a>
                {PERSONAL_INFO.linkedin && (
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Visit Fathima T on LinkedIn"
                    className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm text-slate-300 bg-white/[0.04] border border-white/[0.1] hover:border-blue-400/50 hover:bg-blue-500/15 hover:text-white transition-all"
                  >
                    <FaLinkedinIn className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span className="hidden sm:inline font-medium">LinkedIn</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Lazy-Loaded Animated 3D Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Suspense fallback={
                <div className="h-[360px] sm:h-[440px] lg:h-[520px] xl:h-[560px]">
                  <SceneLoader label="Loading portrait..." />
                </div>
              }>
                <PortraitScene />
              </Suspense>
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -inset-x-[4%] -top-[4%] z-10 h-[108%]"
            >
              {portraitTechBadges.map(({ name, icon: Icon, color, placement, delay, duration }) => (
                <motion.div
                  key={name}
                  title={name}
                  initial={{ opacity: 0, scale: 0.7, y: 12 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -8, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.7 + delay },
                    scale: { duration: 0.5, delay: 0.7 + delay },
                    y: { duration, delay, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  whileHover={{ scale: 1.1, rotateX: 8, rotateY: -8 }}
                  style={{ transformPerspective: 700 }}
                  className={`pointer-events-auto absolute inline-flex h-9 w-9 items-center justify-center rounded-full border border-violet-300/25 bg-slate-950/65 shadow-[0_6px_20px_rgba(76,29,149,0.24),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl sm:h-10 sm:w-10 ${placement}`}
                >
                  <motion.span
                    animate={{ rotate: -360 }}
                    transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                    className="flex items-center justify-center"
                  >
                    <Icon className={`h-4 w-4 shrink-0 drop-shadow-[0_0_8px_currentColor] sm:h-[18px] sm:w-[18px] ${color}`} />
                  </motion.span>
                </motion.div>
              ))}
            </motion.div>

            {/* Subtle interaction hint */}
         
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="hidden md:flex justify-center mt-10"
        >
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-2 text-slate-500 hover:text-violet-300 transition-colors cursor-pointer"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.25em]">Scroll</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <FaArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
