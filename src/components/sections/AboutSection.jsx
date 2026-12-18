import { motion } from 'framer-motion'
import { GraduationCap, Layers, MapPin, Rocket, Sparkles, User } from 'lucide-react'
import { ABOUT_CARDS, PROFILE } from '../../data/portfolioData'
import GlassCard from '../ui/GlassCard'
import SectionHeader from '../ui/SectionHeader'

const ICON_MAP = {
  User,
  MapPin,
  GraduationCap,
  Sparkles,
  Rocket,
}

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Curious Mind,"
          highlight="Code-First Mindset"
          subtitle="Blending Computer Science fundamentals with modern web craftsmanship."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <GlassCard className="h-full p-7 sm:p-8">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/30 bg-gradient-to-br from-blue-600/25 to-purple-600/25 text-purple-300">
                <Layers size={22} />
              </div>

              <h3 className="font-display text-2xl font-bold text-white">
                Who I Am
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {PROFILE.aboutIntro}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                  <p className="font-mono text-xs text-slate-400 uppercase">Primary Focus</p>
                  <p className="mt-1 font-display text-base font-semibold text-white">
                    Full Stack Web
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                  <p className="font-mono text-xs text-slate-400 uppercase">Mindset</p>
                  <p className="mt-1 font-display text-base font-semibold text-purple-300">
                    Always Learning
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right Information Cards Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_CARDS.map((card, index) => {
              const Icon = ICON_MAP[card.icon] || User
              const isWide = card.id === 'goal'
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className={isWide ? 'sm:col-span-2' : ''}
                >
                  <GlassCard className="h-full p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br ${card.accent} text-purple-200`}
                      >
                        <Icon size={20} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                          {card.label}
                        </p>
                        <p className="mt-1 font-display text-base font-semibold text-white sm:text-lg">
                          {card.value}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
