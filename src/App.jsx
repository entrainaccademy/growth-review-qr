import { useEffect, useState } from 'react'
import Hero from './components/Hero'
import SocialCard from './components/SocialCard'
import CatalogPage from './components/CatalogPage'
import { SOCIAL_LINKS } from './data/socialLinks'

function AgencyBackgroundPattern() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Vertical mask fading pattern out cleanly before the footer */}
        <linearGradient id="agency-pattern-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" />
          <stop offset="64%" stopColor="white" />
          <stop offset="78%" stopColor="#808080" />
          <stop offset="88%" stopColor="black" />
          <stop offset="100%" stopColor="black" />
        </linearGradient>

        <mask id="agency-pattern-mask" maskContentUnits="objectBoundingBox">
          <rect width="1" height="1" fill="url(#agency-pattern-fade)" />
        </mask>

        {/* Seamless 280x280 digital marketing agency monoline doodle tile */}
        <pattern
          id="agency-doodles"
          width="280"
          height="280"
          patternUnits="userSpaceOnUse"
        >
          <g
            fill="none"
            stroke="#141416"
            strokeOpacity="0.07"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* 1. Megaphone / Campaign Launch */}
            <g transform="translate(22, 22) rotate(-12 20 20)">
              <path d="M6 16v8a2 2 0 0 0 2 2h4l14 7V7L12 14H8a2 2 0 0 0-2 2z" />
              <path d="M12 26l2 8h4l-2-7" />
              <path d="M31 15c2 2.5 2 7.5 0 10" />
            </g>

            {/* 2. Rising Growth Chart */}
            <g transform="translate(115, 18)">
              <path d="M4 32V8" />
              <path d="M4 32h32" />
              <path d="M9 25l8-8 6 5 11-12" />
              <path d="M28 10h6v6" />
            </g>

            {/* 3. Target / Performance Bullseye */}
            <g transform="translate(212, 24)">
              <circle cx="20" cy="20" r="15" />
              <circle cx="20" cy="20" r="9" />
              <circle cx="20" cy="20" r="3" />
              <path d="M29 11l9-9" />
              <path d="M34 2h4v4" />
            </g>

            {/* 4. Mobile Social Feed Card */}
            <g transform="translate(65, 92) rotate(6 18 22)">
              <rect x="6" y="4" width="24" height="36" rx="4" />
              <path d="M15 9h6" />
              <rect x="10" y="14" width="16" height="10" rx="1.5" />
              <path d="M10 29h10" />
              <path d="M10 33h14" />
            </g>

            {/* 5. Sparkle / Creative Idea Bulb */}
            <g transform="translate(168, 96)">
              <path d="M18 6a10 10 0 0 0-6 18c1.5 1.2 2 2.5 2 4h8c0-1.5.5-2.8 2-4a10 10 0 0 0-6-18z" />
              <path d="M15 32h6" />
              <path d="M16 35h4" />
              <path d="M18 1v2" />
              <path d="M5 10l2 1.5" />
              <path d="M31 10l-2 1.5" />
            </g>

            {/* 6. Search / SEO Magnifier */}
            <g transform="translate(226, 124) rotate(-8 18 18)">
              <circle cx="15" cy="15" r="10" />
              <path d="M22.5 22.5L32 32" />
              <path d="M11 15h8" />
              <path d="M15 11v8" />
            </g>

            {/* 7. Bar Analytics Graph */}
            <g transform="translate(16, 162)">
              <rect x="4" y="20" width="6" height="14" rx="1" />
              <rect x="14" y="12" width="6" height="22" rx="1" />
              <rect x="24" y="6" width="6" height="28" rx="1" />
              <path d="M2 36h32" />
            </g>

            {/* 8. Cursor Click / Conversion */}
            <g transform="translate(114, 178)">
              <path d="M8 6l20 10-8.5 2.5L17 27 8 6z" />
              <path d="M22 21l7 7" />
              <path d="M4 10h2" />
              <path d="M10 2v2" />
            </g>

            {/* 9. Share / Network Nodes */}
            <g transform="translate(198, 206)">
              <circle cx="8" cy="18" r="4" />
              <circle cx="28" cy="8" r="4" />
              <circle cx="28" cy="28" r="4" />
              <path d="M11.6 16.2l12.8-6.4" />
              <path d="M11.6 19.8l12.8 6.4" />
            </g>

            {/* 10. Reel / Video Play Frame */}
            <g transform="translate(46, 224) rotate(-6 18 16)">
              <rect x="4" y="6" width="28" height="20" rx="3" />
              <path d="M15 12l8 4-8 4v-8z" />
              <path d="M4 11h28" />
            </g>
          </g>
        </pattern>
      </defs>

      <rect
        width="100%"
        height="100%"
        fill="url(#agency-doodles)"
        mask="url(#agency-pattern-mask)"
      />
    </svg>
  )
}

function DecorativeFooter() {
  return (
    <footer
      aria-hidden="true"
      className="pointer-events-none relative z-10 mx-auto flex w-full max-w-6xl shrink-0 items-end justify-between px-4 pt-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-3 sm:pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:px-12 lg:pb-4"
    >
      {/* 1. Left (Visible on all screens): Campaign Megaphone & Broadcast Waves */}
      <svg
        width="220"
        height="104"
        viewBox="0 0 180 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[44px] w-[92px] shrink-0 text-[#141416]/[0.21] min-[380px]:h-[50px] min-[380px]:w-[106px] sm:h-[80px] sm:w-[170px] lg:h-[104px] lg:w-[220px]"
      >
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M24 44v12a4 4 0 0 0 4 4h10l32 14V26L38 40H28a4 4 0 0 0-4 4z" />
          <path d="M38 60l6 16h10l-5-14" />
          <path d="M70 36c6 8 6 20 0 28" />
          <path d="M84 30c10 12 10 28 0 40" />
          <circle cx="116" cy="48" r="3" />
          <path d="M128 38l8-6" />
          <path d="M130 56l10 3" />
        </g>
      </svg>

      {/* 2. Flanking Left (md+ only): Social Feed & Analytics Phone */}
      <svg
        width="220"
        height="104"
        viewBox="0 0 180 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden h-[52px] w-[112px] shrink-0 text-[#141416]/[0.20] md:block sm:h-[80px] sm:w-[170px] lg:h-[104px] lg:w-[220px]"
      >
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="64" y="10" width="44" height="66" rx="7" />
          <path d="M80 17h12" />
          <rect x="71" y="25" width="30" height="18" rx="3" />
          <path d="M76 38l6-6 5 4 8-7" />
          <path d="M72 52h18" />
          <path d="M72 60h26" />
          <circle cx="126" cy="30" r="8" />
          <path d="M126 26v8M122 30h8" />
        </g>
      </svg>

      {/* 3. Center (Visible on all screens): Growth Analytics & Upward Arrow */}
      <svg
        width="220"
        height="104"
        viewBox="0 0 180 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[44px] w-[92px] shrink-0 text-[#141416]/[0.22] min-[380px]:h-[50px] min-[380px]:w-[106px] sm:h-[80px] sm:w-[170px] lg:h-[104px] lg:w-[220px]"
      >
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M28 72h124" />
          <rect x="44" y="50" width="14" height="22" rx="2" />
          <rect x="68" y="38" width="14" height="34" rx="2" />
          <rect x="92" y="26" width="14" height="46" rx="2" />
          <rect x="116" y="16" width="14" height="56" rx="2" />
          <path d="M40 38l26-12 22 6 44-24" />
          <path d="M118 8h14v14" />
        </g>
      </svg>

      {/* 4. Flanking Right (md+ only): Performance Target & Conversion Arrow */}
      <svg
        width="220"
        height="104"
        viewBox="0 0 180 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden h-[52px] w-[112px] shrink-0 text-[#141416]/[0.20] md:block sm:h-[80px] sm:w-[170px] lg:h-[104px] lg:w-[220px]"
      >
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="86" cy="46" r="28" />
          <circle cx="86" cy="46" r="18" />
          <circle cx="86" cy="46" r="7" />
          <path d="M104 28l24-20" />
          <path d="M118 8h10v10" />
          <path d="M44 64l-12 10" />
        </g>
      </svg>

      {/* 5. Right (Visible on all screens): Agency Laptop Dashboard & Creative Spark */}
      <svg
        width="220"
        height="104"
        viewBox="0 0 180 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[44px] w-[92px] shrink-0 text-[#141416]/[0.21] min-[380px]:h-[50px] min-[380px]:w-[106px] sm:h-[80px] sm:w-[170px] lg:h-[104px] lg:w-[220px]"
      >
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="44" y="18" width="92" height="48" rx="5" />
          <path d="M32 72h116" />
          <path d="M56 54l16-14 14 9 24-19" />
          <path d="M104 30h6v6" />
          <path d="M148 16v10M143 21h10" />
          <circle cx="32" cy="24" r="4" />
        </g>
      </svg>
    </footer>
  )
}

function getInitialRoute() {
  if (typeof window === 'undefined') return '/'
  return window.location.pathname === '/catalog' ? '/catalog' : '/'
}

export default function App() {
  const [route, setRoute] = useState(getInitialRoute)

  useEffect(() => {
    const onPopState = () => {
      setRoute(window.location.pathname === '/catalog' ? '/catalog' : '/')
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (path) => {
    const target = path === '/catalog' ? '/catalog' : '/'
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target)
    }
    setRoute(target)
  }

  return (
    <div className="studio-backdrop relative flex w-full flex-col overflow-x-hidden">
      {/* 4px Fixed Brand Gradient Top Accent Bar */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[4px] bg-gradient-to-r from-[#4355A5] to-[#141414]"
      />

      {/* Seamless Digital Marketing Agency Line-Art Pattern */}
      <AgencyBackgroundPattern />

      {/* Soft White Radial Spotlight Behind Upper Hero Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_56%_36%_at_50%_18%,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0)_100%)]"
      />

      {route === '/catalog' ? (
        <CatalogPage onBack={() => navigate('/')} />
      ) : (
        <>
          <div className="h-[4px] shrink-0" aria-hidden="true" />
          <Hero />

          <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-1.5 sm:px-6 sm:py-4 lg:px-8">
            <div className="mx-auto flex w-full max-w-[400px] flex-col gap-2.5 min-[481px]:max-w-none min-[481px]:flex-row min-[481px]:flex-wrap min-[481px]:justify-center min-[481px]:gap-4 min-[1025px]:grid min-[1025px]:grid-cols-3 min-[1025px]:gap-6">
              {SOCIAL_LINKS.map((item) => (
                <SocialCard key={item.id} item={item} onNavigate={navigate} />
              ))}
            </div>
          </main>

          <DecorativeFooter />
        </>
      )}
    </div>
  )
}
