import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, highlight, subtitle, align = 'center' }) {
  const alignClasses = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-2xl mb-10 md:mb-12 ${alignClasses}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full text-xs font-mono uppercase tracking-[0.18em] text-violet-300 bg-violet-500/10 border border-violet-400/25">
          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-violet-400 to-sky-400 shadow-[0_0_8px_rgba(168,85,247,0.9)]" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
        {title}{' '}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
