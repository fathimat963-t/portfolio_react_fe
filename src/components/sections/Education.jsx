import { motion } from 'framer-motion'
import {
  FaGraduationCap,
  FaLaptopCode,
  FaUniversity,
} from 'react-icons/fa'
import SectionHeader from '../ui/SectionHeader'
import GlowCard from '../ui/GlowCard'
import { EDUCATION } from '../../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="relative py-16 sm:py-20 lg:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Path"
          title="Education &"
          highlight="Training"
          subtitle="My academic background and technical training in MERN Stack Development."
        />

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Glowing Vertical Line */}
          <div
            className="absolute left-5 md:left-1/2 md:-translate-x-px top-2 bottom-2 w-0.5 bg-gradient-to-b from-violet-500 via-blue-500 to-violet-500/20"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EDUCATION.map((item, idx) => {
              const isEven = idx % 2 === 0
              const Icon = item.id === 'luminar' ? FaLaptopCode : FaGraduationCap

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-[#060917] border-2 border-violet-400 shadow-[0_0_24px_rgba(139,92,246,0.65)]">
                    <Icon className="w-4 h-4 text-violet-300" />
                  </div>

                  {/* Card Column */}
                  <div
                    className={`w-full md:w-[calc(50%-2.5rem)] pl-16 md:pl-0 ${
                      isEven ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <GlowCard className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] text-violet-200 bg-violet-500/15 border border-violet-400/25">
                          {item.badge}
                        </span>
                        {item.period && (
                          <span className="text-xs font-mono text-sky-300">
                            {item.period}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-white">
                        {item.title}
                      </h3>

                      <div className="mt-2 space-y-1.5 text-sm">
                        {item.institution && (
                          <p className="font-medium text-violet-200">
                            {item.institution}
                          </p>
                        )}
                        {item.university && (
                          <p className="inline-flex items-center gap-2 text-violet-200 font-medium">
                            <FaUniversity className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                            <span>{item.university}</span>
                          </p>
                        )}
                        {item.location && (
                          <p className="text-xs text-slate-400">{item.location}</p>
                        )}
                      </div>

                      {item.description && (
                        <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </GlowCard>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
