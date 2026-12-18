import { ArrowUp, Code2 } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../../data/portfolioData'
import SocialIcons from '../ui/SocialIcons'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/10 bg-[#03050e]/95 pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 pb-10 md:flex-row md:items-center">
          {/* Brand */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/35 bg-purple-500/15 text-purple-300">
                <Code2 size={18} />
              </span>
              <span className="font-display text-lg font-bold text-white">{PROFILE.name}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Aspiring Full Stack Developer &amp; Computer Science Engineering student building
              modern, impactful web experiences.
            </p>
          </div>

          {/* Quick navigation links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-sm text-slate-400 transition hover:text-purple-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials + Back to top */}
          <div className="flex items-center gap-3">
            <SocialIcons size="sm" />
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              title="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 text-purple-200 transition hover:-translate-y-0.5 hover:bg-purple-500/30 hover:text-white"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p className="text-sm font-medium text-slate-300">
            Designed &amp; Developed with ❤️ by {PROFILE.name}
          </p>
          <p className="font-mono text-slate-500">
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, Tailwind &amp; Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  )
}
