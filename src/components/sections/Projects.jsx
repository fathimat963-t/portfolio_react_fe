import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  FaChevronLeft,
  FaChevronRight,
  FaGithub,
  FaExternalLinkAlt,
  FaLinkedinIn,
  FaClock,
} from 'react-icons/fa'
import SectionHeader from '../ui/SectionHeader'
import GlowCard from '../ui/GlowCard'
import { PROJECTS } from '../../data/portfolioData'

function TiltProjectCard({ project, index }) {

  const cardRef = useRef(null)
  const [notice, setNotice] = useState('')

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 22 })
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 22 })

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7])

  const handleMouseMove = (e) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const xPct = (e.clientX - rect.left) / rect.width - 0.5
    const yPct = (e.clientY - rect.top) / rect.height - 0.5

    mouseX.set(xPct)
    mouseY.set(yPct)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const handlePlaceholderClick = (label) => {
    setNotice(`${label} link will be added soon.`)

    window.setTimeout(() => {
      setNotice((prev) =>
        prev === `${label} link will be added soon.` ? '' : prev
      )
    }, 3200)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="h-full will-change-transform"
      >
        <GlowCard className="h-full flex flex-col group">
          <div className="relative aspect-video w-full overflow-hidden border-b border-white/[0.08]">
            <div
              className={`absolute inset-0 bg-gradient-to-tr ${project.accent} opacity-35 group-hover:opacity-15 transition-opacity duration-500 z-10 pointer-events-none`}
            />

            <img
              src={project.image}
              alt={`${project.title} project preview`}
              loading="lazy"
              className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <span className="absolute top-3.5 left-3.5 z-20 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold text-white bg-[#060917]/75 backdrop-blur-md border border-white/[0.15]">
              {String(index + 1).padStart(2, '0')}
            </span>

            {project.demo && (
              <span className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase tracking-wider text-emerald-200 bg-[#060917]/75 backdrop-blur-md border border-emerald-400/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Live
              </span>
            )}
          </div>

          <div className="flex flex-col flex-1 p-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-violet-300">
              {project.subtitle}
            </span>

            <h3 className="mt-1.5 text-xl font-bold text-white group-hover:text-gradient transition-all">
              {project.title}
            </h3>

            <p className="mt-3 text-sm text-slate-400 leading-relaxed flex-1">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-violet-100 bg-gradient-to-r from-violet-500/15 via-purple-500/10 to-blue-500/15 border border-violet-400/25"
                >
                  {tag}
                </span>
              ))}
            </div>

            {notice && (
              <p
                role="status"
                className="mt-3 px-3 py-1.5 rounded-lg text-[11px] font-mono text-sky-200 bg-blue-500/10 border border-blue-400/25"
              >
                {notice}
              </p>
            )}

            <div className="mt-5 pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-2.5">
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[110px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-white btn-primary"
                >
                  <FaExternalLinkAlt className="w-3 h-3" />
                  Live Demo
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handlePlaceholderClick('Live Demo')}
                  className="flex-1 min-w-[110px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-400 bg-white/[0.03] border border-dashed border-white/[0.14] hover:border-violet-400/40 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  <FaClock className="w-3 h-3" />
                  Demo Soon
                </button>
              )}

              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[100px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-200 btn-secondary"
                >
                  <FaGithub className="w-3.5 h-3.5" />
                  GitHub
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handlePlaceholderClick('GitHub')}
                  className="flex-1 min-w-[100px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-400 bg-white/[0.03] border border-dashed border-white/[0.14] hover:border-violet-400/40 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  <FaGithub className="w-3.5 h-3.5" />
                  GitHub Soon
                </button>
              )}

              {project.linkedinPost ? (
                <a
                  href={project.linkedinPost}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[115px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-sky-200 bg-blue-500/15 border border-blue-400/30 hover:bg-blue-500/25 transition-all"
                >
                  <FaLinkedinIn className="w-3.5 h-3.5" />
                  LinkedIn Post
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handlePlaceholderClick('LinkedIn Post')}
                  className="flex-1 min-w-[115px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-400 bg-white/[0.03] border border-dashed border-white/[0.14] hover:border-blue-400/40 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  <FaLinkedinIn className="w-3.5 h-3.5" />
                  LinkedIn Post Soon
                </button>
              )}
            </div>
          </div>
        </GlowCard>
      </motion.div>
    </motion.article>
  )
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const showProject = (nextIndex) => {
    const wrappedIndex =
      (nextIndex + PROJECTS.length) % PROJECTS.length
    setDirection(nextIndex > activeIndex ? 1 : -1)
    setActiveIndex(wrappedIndex)
  }

  const showPrevious = () => showProject(activeIndex - 1)
  const showNext = () => showProject(activeIndex + 1)

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') showPrevious()
    if (event.key === 'ArrowRight') showNext()
  }

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-20 lg:py-24"
      onKeyDown={handleKeyDown}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured"
          highlight="Projects"
          subtitle="A selection of interactive, responsive web projects built to make everyday moments a little more useful and fun."
        />

        <div
          className="mx-auto w-full max-w-2xl"
          role="region"
          aria-label="Featured projects carousel"
          tabIndex={0}
        >
          <div className="relative">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={PROJECTS[activeIndex].id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 70, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction * -70, scale: 0.97 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) showNext()
                  if (info.offset.x > 60) showPrevious()
                }}
                className="touch-pan-y"
              >
                <TiltProjectCard
                  project={PROJECTS[activeIndex]}
                  index={activeIndex}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Show previous project"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-violet-400/25 bg-violet-500/10 text-violet-200 transition-all hover:border-violet-300/50 hover:bg-violet-500/20"
            >
              <FaChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2" aria-label="Choose a project">
              {PROJECTS.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => showProject(index)}
                  aria-label={`Show ${project.title}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeIndex
                      ? 'w-8 bg-gradient-to-r from-violet-400 to-blue-400'
                      : 'w-2.5 bg-slate-600/70 hover:bg-violet-300/70'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Show next project"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-violet-400/25 bg-violet-500/10 text-violet-200 transition-all hover:border-violet-300/50 hover:bg-violet-500/20"
            >
              <FaChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}