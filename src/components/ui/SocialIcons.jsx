import { SOCIAL_LINKS } from '../../data/portfolioData'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './BrandIcons'

const ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
}

export default function SocialIcons({ size = 'md', showLabels = false, className = '' }) {
  const sizeClasses =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10'
  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 20 : 18

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {SOCIAL_LINKS.map((social) => {
        const Icon = ICON_MAP[social.id]
        return (
          <a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.name} profile (${social.placeholderNote})`}
            title={`${social.name} (${social.handle}) — ${social.placeholderNote}`}
            className={`group inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400/50 hover:bg-purple-500/15 hover:text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] ${
              showLabels ? 'px-4 py-2.5 text-sm font-medium' : sizeClasses
            }`}
          >
            <Icon
              size={iconSize}
              className="transition-transform duration-300 group-hover:scale-110"
            />
            {showLabels && <span>{social.name}</span>}
          </a>
        )
      })}
    </div>
  )
}
