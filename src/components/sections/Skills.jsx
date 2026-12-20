import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import GlowCard from '../ui/GlowCard'
import {
  SKILLS,
  SKILL_CATEGORIES,
  SKILL_LEVEL_META,
} from '../../data/portfolioData'

const LEVEL_STYLES = {
  Beginner: 'text-sky-200 bg-blue-500/15 border-blue-400/30',
  Learning: 'text-violet-200 bg-violet-500/15 border-violet-400/30',
  Familiar: 'text-purple-100 bg-gradient-to-r from-violet-500/25 to-blue-500/25 border-violet-400/40',
}

const STAGES = ['Beginner', 'Learning', 'Familiar']

function SkillCard({ skill, index }) {
  const Icon = skill.icon
  const meta = SKILL_LEVEL_META[skill.level] || SKILL_LEVEL_META.Learning
  const badgeStyle = LEVEL_STYLES[skill.level] || LEVEL_STYLES.Learning

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: index % 2 === 0 ? -36 : 36, y: 12, scale: 0.98 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: (index % 4) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5, scale: 1.015 }}
      className="h-full"
    >
      <GlowCard spotlightColor={skill.glow} className="p-5 h-full group flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-violet-500/10 via-purple-500/5 to-blue-500/10 border border-white/[0.1] transition-transform duration-300 group-hover:scale-110"
              style={{
                boxShadow: `0 0 24px -6px ${skill.glow}`,
              }}
            >
              <Icon className="w-6 h-6" style={{ color: skill.color }} />
            </div>
            <span
              className={`text-[11px] font-mono font-medium px-2.5 py-1 rounded-full border ${badgeStyle}`}
            >
              {meta.label}
            </span>
          </div>

          <h4 className="mt-4 text-base font-semibold text-white group-hover:text-violet-100 transition-colors">
            {skill.name}
          </h4>
        </div>

        {/* Animated Horizontal Level Progress Bar */}
        <div className="mt-4">
          <div
            className="grid grid-cols-3 gap-1"
            role="img"
            aria-label={`${skill.name} skill stage: ${meta.label}`}
          >
            {STAGES.map((stage, stageIndex) => {
              const isCurrent = stage === skill.level
              return (
                <motion.span
                  key={stage}
                  initial={{ opacity: 0, scaleX: 0.5 }}
                  whileInView={{ opacity: isCurrent ? 1 : 0.24, scaleX: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.12 + (index % 4) * 0.05 + stageIndex * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block h-2 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-blue-400"
                  style={{
                    transformOrigin: 'left',
                    boxShadow: isCurrent
                      ? '0 0 14px rgba(139, 92, 246, 0.55)'
                      : 'none',
                  }}
                />
              )
            })}
          </div>

          {/* Qualitative Stage Labels (no arbitrary percentages) */}
          <div className="mt-2 flex items-center justify-between text-[10px] font-mono">
            {STAGES.map((stage) => {
              const isCurrent = stage === skill.level
              return (
                <span
                  key={stage}
                  className={
                    isCurrent
                      ? 'text-violet-200 font-semibold'
                      : 'text-slate-500'
                  }
                >
                  {stage}
                </span>
              )
            })}
          </div>
        </div>
      </GlowCard>
    </motion.div>
  )
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all')

  const groupCategories = SKILL_CATEGORIES.filter((c) => c.id !== 'all')
  const visibleGroups =
    activeCategory === 'all'
      ? groupCategories
      : groupCategories.filter((c) => c.id === activeCategory)

  return (
    <section id="skills" className="relative py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Tech Stack"
          title="Skills &"
          highlight="Technologies"
          subtitle="Explore my frontend foundations, frameworks and libraries, backend, database, and development tools with honest skill-level labels."
        />

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-200 bg-white/[0.03] border border-white/[0.06]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600/45 via-purple-600/40 to-blue-600/40 border border-violet-400/45 shadow-[0_0_24px_rgba(139,92,246,0.3)]"
                  />
                )}
                <span className="relative z-10">{category.label}</span>
              </button>
            )
          })}
        </motion.div>

        {/* Level Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8 text-xs font-mono text-slate-400">
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-sky-400" />
            Beginner
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-violet-600 to-blue-500" />
            Learning
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-sky-400" />
            Familiar
          </span>
        </div>

        {/* Grouped Skill Categories */}
        <div className="space-y-9">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const items = SKILLS.filter((skill) => skill.category === group.id)
              return (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-5">
                    <h3 className="text-lg sm:text-xl font-bold text-white whitespace-nowrap">
                      <span className="text-gradient">{group.label}</span>
                    </h3>
                    <span className="h-px flex-1 bg-gradient-to-r from-violet-500/45 via-blue-500/25 to-transparent" />
                    <span className="text-xs font-mono text-slate-400 shrink-0">
                      {items.length} {items.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>

                  {/* Responsive Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {items.map((skill, idx) => (
                      <SkillCard key={skill.name} skill={skill} index={idx} />
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
