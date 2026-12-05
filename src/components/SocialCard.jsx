import { ArrowRight, Globe, Images, Instagram } from 'lucide-react'

const ICONS = {
  Images,
  Globe,
  Instagram,
}

export default function SocialCard({ item, onNavigate }) {
  const Icon = ICONS[item.icon] || Globe

  const handleClick = (event) => {
    if (item.isInternal && onNavigate) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return
      }
      event.preventDefault()
      onNavigate(item.href)
    }
  }

  return (
    <a
      href={item.href}
      onClick={handleClick}
      {...(!item.isInternal
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {})}
      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EE] bg-white shadow-[0_6px_22px_-6px_rgba(16,15,15,0.06),0_1px_3px_rgba(16,15,15,0.04)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-14px_rgba(16,15,15,0.14),0_4px_14px_-2px_rgba(67,85,165,0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4355A5]/60 focus-visible:ring-offset-2 sm:rounded-3xl min-[481px]:w-[calc(50%-0.5rem)] min-[481px]:max-w-[380px] min-[1025px]:w-auto min-[1025px]:max-w-none ${item.hoverBorderClass}`}
    >
      {/* Top Curved Diagonal Sweep Header Shape */}
      <div className="relative px-3 pt-2.5 pb-3 sm:px-5 sm:pt-4.5 sm:pb-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 360 96"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M0 0 H360 V68 Q210 96 0 58 Z"
            fill="currentColor"
            className={item.sweepColorClass}
          />
          {/* Subtle diagonal growth slash echoing Entrain's logo */}
          <path
            d="M274 78 L314 38"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            className={`opacity-[0.12] transition-opacity duration-300 group-hover:opacity-[0.22] ${item.accentRibbonClass}`}
          />
        </svg>

        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="min-w-0 pt-0.5">
            <p
              className={`truncate text-[10px] font-bold uppercase tracking-wider sm:text-[11px] ${item.kickerClass}`}
            >
              {item.kicker}
            </p>
            <h2 className="mt-0.5 truncate text-sm font-extrabold tracking-tight text-[#111113] sm:text-lg">
              {item.title}
            </h2>
          </div>

          {/* Overlapping Arch/Capsule Icon Badge with White Cutout Ring */}
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-[3px] ring-white transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 sm:h-12 sm:w-12 sm:rounded-2xl ${item.badgeClass}`}
          >
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
          </div>
        </div>
      </div>

      {/* Lower Body & CTA */}
      <div className="relative z-10 flex flex-1 flex-col px-3 pt-0.5 pb-2.5 sm:px-5 sm:pt-1.5 sm:pb-4.5">
        <p className="line-clamp-2 flex-1 text-[11.5px] leading-[1.35] text-[#52525B] sm:line-clamp-none sm:text-sm sm:leading-relaxed">
          {item.description}
        </p>

        <div className="mt-2 flex items-center justify-between gap-2 sm:mt-4">
          <span
            className={`text-xs font-bold transition-colors duration-300 sm:text-sm ${item.ctaTextClass}`}
          >
            {item.cta}
          </span>

          <span
            className={`inline-flex h-6 w-8 items-center justify-center rounded-full transition-all duration-300 group-hover:w-10 sm:h-8 sm:w-10 sm:group-hover:w-12 ${item.ctaArrowClass}`}
          >
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 sm:h-4 sm:w-4"
              strokeWidth={2.25}
            />
          </span>
        </div>
      </div>
    </a>
  )
}
