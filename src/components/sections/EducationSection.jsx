import { motion } from 'framer-motion'
import { BookOpen, Calendar, GraduationCap } from 'lucide-react'
import { EDUCATION_TIMELINE } from '../../data/portfolioData'
import GlassCard from '../ui/GlassCard'
import SectionHeader from '../ui/SectionHeader'

export default function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Journey"
          title="Education"
          highlight="Timeline"
          subtitle="Building strong theoretical foundations alongside practical software engineering skills."
        />

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Glowing vertical line */}
          <div className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-gradient-to-b from-purple-500 via-blue-500/70 to-transparent sm:left-4" />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  className={`absolute top-7 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[33px] ${
                    edu.isCurrent
                      ? 'border-purple-300 bg-purple-600 shadow-[0_0_18px_rgba(168,85,247,0.85)]'
                      : 'border-blue-400/50 bg-[#0b1230]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      edu.isCurrent ? 'bg-white' : 'bg-blue-400'
                    }`}
                  />
                </span>

                <GlassCard className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 text-purple-300">
                        <GraduationCap size={22} />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-sky-300">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    {/* Status Pill */}
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-xs font-medium ${
                        edu.isCurrent
                          ? 'border border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                          : 'border border-white/15 bg-white/5 text-slate-300'
                      }`}
                    >
                      {edu.isCurrent && (
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                      )}
                      {edu.status}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar size={14} className="text-purple-300" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-purple-200">
                      <BookOpen size={14} className="text-sky-400" />
                      {edu.grade}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{edu.summary}</p>

                  {/* Coursework Chips */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {edu.coursework.map((subject) => (
                      <span
                        key={subject}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
