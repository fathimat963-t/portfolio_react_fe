import { motion } from 'framer-motion'
import { FaCode, FaBrain, FaRocket } from 'react-icons/fa'
import SectionHeader from '../ui/SectionHeader'
import GlowCard from '../ui/GlowCard'
import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from '../../data/portfolioData'

const ICON_MAP = {
  math: FaBrain,
  mern: FaCode,
  objective: FaRocket,
}

export default function About() {
  return (
    <section id="about" className="relative py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Turning Analytical Logic Into"
          highlight="Modern Web Apps"
          subtitle="A closer look at my Mathematics foundation, my MERN Stack journey, and the developer I am striving to become."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Narrative Glass Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="lg:col-span-7"
          >
            <GlowCard className="h-full p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-400/90" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/90" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
                </div>
                <span className="text-xs font-mono text-slate-400">
                  about-fathima.T
                </span>
              </div>

              <div className="space-y-4 text-slate-300 leading-relaxed text-[15px] sm:text-base">
                <p>
                  Hello! I&apos;m{' '}
                  <span className="text-white font-semibold">{PERSONAL_INFO.name}</span>,
                  an <span className="text-violet-300 font-medium">{PERSONAL_INFO.role}</span>{' '}
                  passionate about crafting clean, interactive, and visually memorable web
                  applications. My background in{' '}
                  <span className="text-sky-300 font-medium">Mathematics</span> trained me to
                  break complex challenges into clear, logical steps—a mindset I bring to every
                  component, API, and user flow I write.
                </p>

                <p>
                  Currently advancing my full-stack skills at{' '}
                  <span className="text-white font-medium">Luminar Technolab</span>, I work
                  across the entire JavaScript ecosystem: designing responsive interfaces with{' '}
                  <span className="text-violet-300">React, Tailwind CSS, Bootstrap, and Material UI</span>,
                  while building reliable server-side logic and data models with{' '}
                  <span className="text-sky-300">Node.js, Express.js, and MongoDB</span>.
                </p>

                <p>
                  My goal is to join a forward-thinking engineering team where I can contribute
                  thoughtful frontend craftsmanship, strengthen my backend architecture skills,
                  and grow into a well-rounded full-stack software engineer.
                </p>
              </div>

              {/* Compact Quick-Facts Row */}
              <div className="mt-6 pt-5 border-t border-white/[0.08] grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    Stack
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">MERN Full-Stack</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    Degree
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">Mathematics</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    Focus
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">Learning &amp; building</p>
                </div>
              </div>
            </GlowCard>
          </motion.div>

          {/* Right: 3 Stacked Highlight Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.id] || FaCode
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4, scale: 1.01 }}
                >
                  <GlowCard className="p-5">
                    <div className="flex items-start gap-4">
                      <div
                        className={`shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${item.accent} border flex items-center justify-center text-violet-200`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-violet-300">
                          {item.label}
                        </span>
                        <h3 className="mt-0.5 text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </GlowCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
