import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { CONTACT_INFO } from '../../data/portfolioData'
import GlassCard from '../ui/GlassCard'
import SectionHeader from '../ui/SectionHeader'
import SocialIcons from '../ui/SocialIcons'

const CONTACT_ICONS = {
  Mail,
  Phone,
  MapPin,
}

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateForm(values) {
  const errors = {}
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g., name@domain.com).'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a subject for your message.'
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject should be at least 3 characters.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a short message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
}

export default function ContactSection({ onNotify }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedData, setSubmittedData] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    const nextForm = { ...form, [name]: value }
    setForm(nextForm)
    if (touched[name]) {
      const nextErrors = validateForm(nextForm)
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const nextErrors = validateForm(form)
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateForm(form)
    setErrors(validationErrors)
    setTouched({ name: true, email: true, subject: true, message: true })

    if (Object.keys(validationErrors).length > 0) {
      onNotify?.({
        type: 'info',
        title: 'Check form fields',
        message: 'Please fix the highlighted fields before sending.',
      })
      return
    }

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmittedData({ name: form.name.trim(), subject: form.subject.trim() })
      setForm(INITIAL_FORM)
      setTouched({})
      setErrors({})
      onNotify?.({
        type: 'success',
        title: 'Message validated & queued!',
        message: 'Thank you for reaching out. Your message has been recorded.',
      })
    }, 550)
  }

  const copyContact = async (item) => {
    try {
      await navigator.clipboard.writeText(item.value)
      setCopiedId(item.id)
      onNotify?.({
        type: 'success',
        title: 'Copied to clipboard',
        message: `${item.value} is ready to paste.`,
      })
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      onNotify?.({
        type: 'info',
        title: 'Copy unavailable',
        message: `You can copy manually: ${item.value}`,
      })
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Build"
          highlight="Something Great"
          subtitle="Have a project idea, internship opportunity, or just want to say hello? Drop a message below."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Contact Info Placeholders & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-5"
          >
            <GlassCard className="p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-white">
                Contact Information
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Always excited to connect with fellow developers, mentors, and recruiters. Email
                and phone entries below are editable placeholders.
              </p>

              <div className="mt-6 space-y-3.5">
                {CONTACT_INFO.map((item) => {
                  const Icon = CONTACT_ICONS[item.icon] || Mail
                  const isCopied = copiedId === item.id
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-purple-400/35"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/15 text-purple-300">
                          <Icon size={18} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                            {item.label}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="block truncate text-sm font-medium text-white transition hover:text-purple-300"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="truncate text-sm font-medium text-white">{item.value}</p>
                          )}
                        </div>
                      </div>

                      {item.copyable && (
                        <button
                          type="button"
                          onClick={() => copyContact(item)}
                          aria-label={`Copy ${item.label}`}
                          title="Copy to clipboard"
                          className="shrink-0 rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:border-purple-400/40 hover:text-white"
                        >
                          {isCopied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="mb-3 font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Social Profiles
                </p>
                <SocialIcons showLabels />
              </div>
            </GlassCard>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <GlassCard className="p-6 sm:p-8" hoverLift={false}>
              {submittedData ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300 shadow-[0_0_28px_rgba(16,185,129,0.25)]">
                    <CheckCircle2 size={32} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Message Sent Successfully!
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                    Thanks, <span className="font-semibold text-white">{submittedData.name}</span>!
                    Your inquiry about{' '}
                    <span className="text-purple-300">&ldquo;{submittedData.subject}&rdquo;</span>{' '}
                    has been captured cleanly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="mt-6 rounded-xl border border-purple-400/35 bg-purple-500/15 px-5 py-2.5 text-sm font-semibold text-purple-100 transition hover:bg-purple-500/25"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Name <span className="text-purple-400">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Your full name"
                        className={`w-full rounded-xl border bg-[#050817]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                          errors.name
                            ? 'border-rose-400/70 focus:border-rose-400'
                            : 'border-white/12 focus:border-purple-400'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle size={13} />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Email <span className="text-purple-400">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl border bg-[#050817]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                          errors.email
                            ? 'border-rose-400/70 focus:border-rose-400'
                            : 'border-white/12 focus:border-purple-400'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                          <AlertCircle size={13} />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Subject <span className="text-purple-400">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.subject)}
                      placeholder="Project collaboration, internship, or inquiry"
                      className={`w-full rounded-xl border bg-[#050817]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                        errors.subject
                          ? 'border-rose-400/70 focus:border-rose-400'
                          : 'border-white/12 focus:border-purple-400'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle size={13} />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                        Message <span className="text-purple-400">*</span>
                      </label>
                      <span className="font-mono text-[11px] text-slate-500">
                        {form.message.trim().length} chars
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Tell me about your project or how we can work together..."
                      className={`w-full resize-none rounded-xl border bg-[#050817]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                        errors.message
                          ? 'border-rose-400/70 focus:border-rose-400'
                          : 'border-white/12 focus:border-purple-400'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle size={13} />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(124,58,237,0.4)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                  >
                    <Send size={16} />
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
