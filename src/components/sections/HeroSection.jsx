import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Code2,
  Download,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react'
import heroDeveloperImg from '../../assets/hero-developer.jpg'
import { PROFILE } from '../../data/portfolioData'
import SocialIcons from '../ui/SocialIcons'

const FLOATING_STACK = [
  { label: 'React & UI/UX', pos: '-top-4 right-6', delay: 0 },
  { label: 'Python & Java', pos: '-bottom-4 left-6', delay: 0.4 },
]

export default function HeroSection({ onResumeDownload }) {
  const [viewMode, setViewMode] = useState('visual') // 'visual' | 'code'

  const scrollToProjects = () => {
    const el = document.getElementById('projects')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Text & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Status Pill */}
          <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-medium text-purple-200">{PROFILE.availability}</span>
            <span className="hidden text-slate-500 sm:inline">•</span>
            <span className="hidden items-center gap-1 text-xs text-slate-300 sm:inline-flex">
              <MapPin size={12} className="text-sky-400" />
              Bengaluru, India
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="block text-slate-200">Hi, I&apos;m</span>
            <span className="text-gradient-primary mt-1 block">{PROFILE.name}</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 font-mono text-sm font-medium tracking-wide text-purple-300 sm:text-base">
            {PROFILE.subtitle}
          </p>

          {/* Description */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(124,58,237,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_42px_rgba(139,92,246,0.65)]"
            >
              <span>View My Work</span>
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              onClick={onResumeDownload}
              className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400/50 hover:bg-purple-500/15 hover:text-white"
            >
              <Download size={17} className="text-purple-300" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
              Connect
            </span>
            <div className="h-px w-8 bg-white/15" />
            <SocialIcons />
          </div>
        </motion.div>

        {/* Right Column: Interactive Futuristic Developer Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-3 w-full max-w-md lg:col-span-5 lg:mt-0 lg:max-w-none"
        >
          {/* Outer Ambient Halo */}
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-blue-600/25 via-purple-600/25 to-fuchsia-500/20 blur-2xl" />

          <div className="glass-surface relative overflow-hidden rounded-[1.75rem] border border-purple-400/25 p-4 shadow-[0_24px_65px_rgba(4,6,17,0.85)]">
            {/* Window Top Bar with Interactive Mode Toggle */}
            <div className="mb-3 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#050816]/85 px-3 py-2">
              <div className="flex min-w-0 items-center gap-1.5">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400/80" />
                <span className="ml-1.5 truncate font-mono text-[11px] text-slate-400">
                  dhanush.workspace
                </span>
              </div>

              <div className="flex shrink-0 rounded-lg border border-white/10 bg-white/[0.04] p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('visual')}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                    viewMode === 'visual'
                      ? 'bg-purple-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Sparkles size={11} />
                  Visual
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('code')}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                    viewMode === 'code'
                      ? 'bg-purple-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Terminal size={11} />
                  Code
                </button>
              </div>
            </div>

            {/* Artwork or Interactive Code Card */}
            {viewMode === 'visual' ? (
              <div className="relative overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={heroDeveloperImg}
                  alt="Futuristic software developer coding workstation illustration"
                  className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040611]/90 via-transparent to-transparent" />
                <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between rounded-xl border border-white/15 bg-[#06091a]/80 px-3.5 py-2.5 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 font-display text-xs font-bold text-white">
                      {PROFILE.initials}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-white">{PROFILE.name}</p>
                      <p className="font-mono text-[10px] text-purple-300">CS Engineering • Full Stack Goal</p>
                    </div>
                  </div>
                  <Code2 size={16} className="text-sky-400" />
                </div>
              </div>
            ) : (
              <div className="flex aspect-square flex-col justify-between rounded-2xl border border-white/10 bg-[#050817] p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
                <div className="space-y-1.5 text-slate-300">
                  <p className="text-slate-500">// developer.profile.js</p>
                  <p>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-sky-300">developer</span> = {'{'}
                  </p>
                  <p className="pl-4">
                    name: <span className="text-emerald-300">&quot;Dhanush T M&quot;</span>,
                  </p>
                  <p className="pl-4">
                    location: <span className="text-emerald-300">&quot;Bengaluru, India&quot;</span>,
                  </p>
                  <p className="pl-4">
                    degree: <span className="text-emerald-300">&quot;B.E. CSE&quot;</span>,
                  </p>
                  <p className="pl-4">
                    stack: [
                    <span className="text-amber-300">
                      &quot;React&quot;, &quot;JS&quot;, &quot;Python&quot;, &quot;Java&quot;, &quot;MySQL&quot;
                    </span>
                    ],
                  </p>
                  <p className="pl-4">
                    goal: <span className="text-emerald-300">&quot;Full Stack Developer&quot;</span>,
                  </p>
                  <p className="pl-4">
                    motto: <span className="text-purple-300">&quot;Turning ideas into reality&quot;</span>
                  </p>
                  <p>{'};'}</p>
                </div>

                <div className="rounded-xl border border-purple-400/20 bg-purple-500/10 p-3 text-[11px] text-purple-200">
                  <span className="text-emerald-400">$</span> status --ready: Building creative
                  digital experiences &amp; solving real-world problems.
                </div>
              </div>
            )}
          </div>

          {/* Floating Animated Badges */}
          {FLOATING_STACK.map((badge) => (
            <motion.div
              key={badge.label}
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 4.2,
                delay: badge.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`glass-surface pointer-events-none absolute hidden rounded-xl border border-purple-400/30 px-3.5 py-2 font-mono text-xs font-medium text-slate-100 shadow-lg sm:block ${badge.pos}`}
            >
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
              {badge.label}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
