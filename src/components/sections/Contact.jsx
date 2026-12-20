import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedinIn,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
} from 'react-icons/fa'
import SectionHeader from '../ui/SectionHeader'
import GlowCard from '../ui/GlowCard'

const CONTACT_INFO = {
  name: 'Fathima T.',
  role: 'Aspiring MERN Stack Developer',
  email: 'fathimat963@gmail.com',
  phone: '9207789972',
  location: 'Kollam, Kerala, India',
  github: 'https://github.com/fathimat963-t',
  linkedin: 'https://linkedin.com/in/fathimat2005',
}

const INITIAL_FORM = {
  from_name: '',
  from_email: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const formRef = useRef(null)
  const submissionLock = useRef(false)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submissionLock.current) return

    if (
      !formData.from_name.trim() ||
      !formData.from_email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setStatus({
        type: 'error',
        message: 'Please fill in all fields before sending your message.',
      })
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'info',
        message:
          'Add your EmailJS service ID, template ID, and public key to a local .env file to enable message delivery. See .env.example for the required variable names.',
      })
      return
    }

    try {
      submissionLock.current = true
      setSubmitting(true)
      await emailjs.sendForm(serviceId, templateId, formRef.current, {
        publicKey,
      })
      setFormData(INITIAL_FORM)
      setStatus({
        type: 'success',
        message:
          'Thank you! Your message has been sent successfully. I will get back to you soon.',
      })
    } catch {
      setStatus({
        type: 'error',
        message:
          'Something went wrong while sending your message. Please check your connection and try again.',
      })
    } finally {
      submissionLock.current = false
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="relative py-16 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Build Something"
          highlight="Remarkable"
          subtitle="Have a project idea or developer opportunity in mind? Drop a message or reach out directly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Direct Contact Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="lg:col-span-5"
          >
            <GlowCard className="h-full p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <span className="inline-flex max-w-full items-center gap-2 px-3 py-1 rounded-full text-[10px] sm:text-[11px] leading-relaxed font-mono tracking-[0.08em] text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 shadow-[0_0_18px_rgba(52,211,153,0.08)]">
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: [1, 1.25, 1], opacity: [1, 0.72, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-1.5 h-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
                  />
                  Available for Developer Opportunities
                </span>

                <div className="mt-5 flex items-center gap-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Connect with {CONTACT_INFO.name}
                    </h3>
                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                      {CONTACT_INFO.role}. Reach out using the contact form and
                      share a little about what you have in mind.
                    </p>
                  </div>
                  <div className="shrink-0 rounded-full bg-gradient-to-br from-violet-400 via-purple-500 to-blue-400 p-[2px] shadow-[0_0_28px_rgba(139,92,246,0.28)]">
                    <img
                      src="/images/fathima-contact.jpeg"
                      alt="Fathima working at her laptop"
                      loading="lazy"
                      decoding="async"
                      className="h-28 w-28 rounded-full object-cover object-[center_30%] sm:h-32 sm:w-32"
                    />
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <motion.a
                    href={`mailto:${CONTACT_INFO.email}`}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-violet-400/45 hover:bg-violet-500/10 transition-all group"
                  >
                    <div className="shrink-0 w-11 h-11 rounded-xl bg-violet-500/15 border border-violet-400/25 flex items-center justify-center text-violet-300 group-hover:scale-105 transition-transform">
                      <FaEnvelope className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                        Email
                      </p>
                      <p className="text-sm font-medium text-white truncate">
                        {CONTACT_INFO.email}
                      </p>
                    </div>
                  </motion.a>
                  <motion.a
                    href={`tel:${CONTACT_INFO.phone}`}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-purple-400/45 hover:bg-purple-500/10 transition-all group"
                  >
                    <div className="shrink-0 w-11 h-11 rounded-xl bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300 group-hover:scale-105 transition-transform">
                      <FaPhoneAlt className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                        Phone
                      </p>
                      <p className="text-sm font-medium text-white">
                        {CONTACT_INFO.phone}
                      </p>
                    </div>
                  </motion.a>
                  <div className="flex items-center gap-4 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                    <div className="shrink-0 w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/25 flex items-center justify-center text-sky-300">
                      <FaMapMarkerAlt className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                        Location
                      </p>
                      <p className="text-sm font-medium text-white">
                        {CONTACT_INFO.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.08]">
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-slate-500 mb-3">
                  Social Profiles
                </p>
                <div className="flex gap-3">
                  <a
                    href={CONTACT_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-200 btn-secondary"
                  >
                    <FaGithub className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href={CONTACT_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-200 btn-secondary"
                  >
                    <FaLinkedinIn className="w-4 h-4 text-sky-400" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </GlowCard>
          </motion.div>

          {/* Right: EmailJS Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="lg:col-span-7"
          >
            <GlowCard className="p-6 sm:p-7 h-full">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="from_name"
                      className="block text-xs font-mono uppercase tracking-[0.14em] text-slate-400 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="from_name"
                      name="from_name"
                      type="text"
                      value={formData.from_name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 bg-[#050918]/80 border border-white/[0.1] focus:outline-none focus:border-violet-400/70 focus:ring-2 focus:ring-violet-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="from_email"
                      className="block text-xs font-mono uppercase tracking-[0.14em] text-slate-400 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="from_email"
                      name="from_email"
                      type="email"
                      value={formData.from_email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 bg-[#050918]/80 border border-white/[0.1] focus:outline-none focus:border-violet-400/70 focus:ring-2 focus:ring-violet-500/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-mono uppercase tracking-[0.14em] text-slate-400 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What would you like to discuss?"
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 bg-[#050918]/80 border border-white/[0.1] focus:outline-none focus:border-violet-400/70 focus:ring-2 focus:ring-violet-500/20 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono uppercase tracking-[0.14em] text-slate-400 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me a little about your project or opportunity..."
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 bg-[#050918]/80 border border-white/[0.1] focus:outline-none focus:border-violet-400/70 focus:ring-2 focus:ring-violet-500/20 transition-all resize-none"
                  />
                </div>

                {/* Feedback Banner */}
                {status.type !== 'idle' && (
                  <div
                    role="status"
                    className={`flex items-start gap-3 p-4 rounded-xl text-sm border ${
                      status.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-200'
                        : status.type === 'info'
                          ? 'bg-blue-500/10 border-blue-400/30 text-sky-200'
                          : 'bg-rose-500/10 border-rose-400/30 text-rose-200'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <FaCheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                    ) : (
                      <FaExclamationCircle
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          status.type === 'info' ? 'text-sky-400' : 'text-rose-400'
                        }`}
                      />
                    )}
                    <p className="leading-relaxed">{status.message}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl text-sm font-semibold text-white btn-primary disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="w-3.5 h-3.5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </GlowCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
