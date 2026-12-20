import { motion } from 'framer-motion'
import { FaLightbulb } from 'react-icons/fa'
import SectionHeader from '../ui/SectionHeader'
import GlowCard from '../ui/GlowCard'

export default function WhyField() {
  return (
    <section id="why-this-field" className="relative py-16 sm:py-20 lg:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="My Motivation"
          title="Why I Chose Web Development"
          highlight="After Mathematics"
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
        >
          <GlowCard className="relative overflow-hidden p-6 sm:p-8 lg:p-10">
            <div
              className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-7">
              <motion.div
                animate={{ y: [0, -4, 0], rotate: [0, 4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-300/20 bg-gradient-to-br from-violet-500/20 to-blue-500/10 text-violet-200 shadow-[0_0_30px_rgba(139,92,246,0.18)]"
              >
                <FaLightbulb className="h-6 w-6" aria-hidden="true" />
              </motion.div>
              <blockquote className="text-lg leading-relaxed text-slate-200 sm:text-xl sm:leading-relaxed lg:text-2xl">
                “After completing my studies in Mathematics, I became interested
                in the world of technology and web development. My background in
                Mathematics helped me develop logical thinking and
                problem-solving skills. I discovered my passion for creating
                websites and learning new technologies. This motivated me to
                choose MERN Stack Development as my career path. I am excited to
                combine my analytical skills with creativity and grow as a Full
                Stack Developer.”
              </blockquote>
            </div>
          </GlowCard>
        </motion.div>
      </div>
    </section>
  )
}
