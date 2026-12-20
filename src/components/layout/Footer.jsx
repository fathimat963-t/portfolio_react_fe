import { FaGithub, FaLinkedinIn, FaEnvelope, FaArrowUp } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative mt-16 border-t border-white/[0.08] bg-[#040712]/70 backdrop-blur-lg"
    >
      {/* Subtle top gradient hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display font-bold text-xl tracking-wider text-white"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 text-xs font-bold">
                FT
              </span>
              {PERSONAL_INFO.logo}
            </a>
            <p className="mt-2 text-sm text-slate-400">
              Building modern, responsive full-stack experiences with the MERN stack.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                whileHover={{ y: -2 }}
                className="text-sm text-slate-400 hover:text-violet-300 transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Socials + Back to Top */}
          <div className="flex items-center gap-3">
            <motion.a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/[0.04] border border-white/[0.1] text-slate-300 hover:text-white hover:border-violet-400/50 hover:bg-violet-500/15 transition-all"
            >
              <FaGithub className="w-4 h-4" />
            </motion.a>
            {PERSONAL_INFO.linkedin && (
              <motion.a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/[0.04] border border-white/[0.1] text-slate-300 hover:text-white hover:border-blue-400/50 hover:bg-blue-500/15 transition-all"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </motion.a>
            )}
            {PERSONAL_INFO.email && (
              <motion.a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send email"
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/[0.04] border border-white/[0.1] text-slate-300 hover:text-white hover:border-purple-400/50 hover:bg-purple-500/15 transition-all"
              >
                <FaEnvelope className="w-4 h-4" />
              </motion.a>
            )}
            <motion.button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="ml-1 w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-violet-600/30 to-blue-600/30 border border-violet-400/35 text-violet-200 hover:text-white hover:-translate-y-0.5 transition-all"
            >
              <FaArrowUp className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>&copy; {year} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="font-mono">
            Crafted with React, Three.js, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </motion.footer>
  )
}
