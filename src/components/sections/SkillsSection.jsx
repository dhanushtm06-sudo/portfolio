import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code, Cpu, Database, Layout } from 'lucide-react'
import { SKILL_CATEGORIES, SKILLS } from '../../data/portfolioData'
import GlassCard from '../ui/GlassCard'
import SectionHeader from '../ui/SectionHeader'

const CATEGORY_ICONS = {
  Frontend: Layout,
  Languages: Code,
  'Database & Tools': Database,
}

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory)

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Arsenal"
          title="Skills &"
          highlight="Core Technologies"
          subtitle="Hands-on proficiency across frontend interfaces, core programming languages, databases, and developer tooling."
        />

        {/* Interactive Category Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-white'
                    : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-purple-400/30 hover:text-slate-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-purple-400/40 bg-gradient-to-r from-blue-600/35 to-purple-600/35 shadow-[0_0_20px_rgba(139,92,246,0.28)]"
                  />
                )}
                {category}
              </button>
            )
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, idx) => {
            const CategoryIcon = CATEGORY_ICONS[skill.category] || Cpu
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
              >
                <GlassCard className="h-full p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/12 text-purple-300">
                        <CategoryIcon size={18} />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-white">
                          {skill.name}
                        </h3>
                        <p className="text-xs text-slate-400">{skill.tag}</p>
                      </div>
                    </div>

                    <span className="rounded-lg border border-purple-400/25 bg-purple-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-purple-200">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="mt-5">
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-900/90 ring-1 ring-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.9, delay: 0.1 + idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color} shadow-[0_0_14px_rgba(139,92,246,0.55)]`}
                      />
                    </div>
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
