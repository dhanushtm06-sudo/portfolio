import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Eye } from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/portfolioData'
import { GitHubIcon } from '../ui/BrandIcons'
import GlassCard from '../ui/GlassCard'
import SectionHeader from '../ui/SectionHeader'

export default function ProjectsSection({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory)

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Work"
          title="Projects Built"
          highlight="With Purpose"
          subtitle="Practical applications combining clean interfaces, structured logic, and interactive user experiences. Click Live Demo to explore each project."
        />

        {/* Project Filter Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {PROJECT_CATEGORIES.map((category) => {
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
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-purple-400/40 bg-gradient-to-r from-blue-600/35 to-purple-600/35 shadow-[0_0_20px_rgba(139,92,246,0.28)]"
                  />
                )}
                {category}
              </button>
            )
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <GlassCard className="flex h-full flex-col overflow-hidden p-0">
                {/* Project Preview Image */}
                <div className="relative overflow-hidden border-b border-white/10">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050817]/80 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 rounded-full border border-purple-400/35 bg-[#06091a]/80 px-3 py-1 font-mono text-[11px] font-medium text-purple-200 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-purple-200">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-purple-400/45 hover:bg-purple-500/15 hover:text-white"
                    >
                      <GitHubIcon size={16} />
                      <span>GitHub</span>
                      <ExternalLink size={13} className="text-slate-400" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600/90 to-purple-600/90 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.3)] transition hover:brightness-110"
                    >
                      <Eye size={16} />
                      <span>Live Demo</span>
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
