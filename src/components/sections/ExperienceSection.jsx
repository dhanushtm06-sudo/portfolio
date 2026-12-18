import { motion } from 'framer-motion'
import { Award, Cpu, Globe, Info, Terminal } from 'lucide-react'
import { EXPERIENCE_ITEMS } from '../../data/portfolioData'
import GlassCard from '../ui/GlassCard'
import SectionHeader from '../ui/SectionHeader'

const ICON_MAP = {
  Globe,
  Terminal,
  Award,
  Cpu,
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Growth & Milestones"
          title="Experience &"
          highlight="Achievements"
          subtitle="Hands-on learning, coding consistency, and practical engineering milestones."
        />

        {/* Clear notice for editable sample placeholders */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto mb-10 flex max-w-2xl items-center gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 sm:text-sm"
        >
          <Info size={18} className="shrink-0 text-amber-300" />
          <span>
            The cards below contain <strong>editable sample placeholders</strong>—customize dates,
            workshop names, or coding platform milestones directly in{' '}
            <code className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-[11px] text-amber-100">
              src/data/portfolioData.js
            </code>
            .
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EXPERIENCE_ITEMS.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || Award
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <GlassCard className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/30 bg-gradient-to-br from-blue-600/20 to-purple-600/25 text-purple-300">
                        <Icon size={22} />
                      </span>

                      {item.isPlaceholder && (
                        <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-amber-200 uppercase">
                          Sample Placeholder • Editable
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-purple-300">{item.subtitle}</p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {item.highlights.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 font-mono text-[11px] text-slate-400">{item.timeframe}</p>
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
