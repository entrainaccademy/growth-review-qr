import { useEffect } from 'react'
import { ArrowLeft, Clock } from 'lucide-react'

export default function CatalogPage({ onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const handleBackClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    onBack()
  }

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 pt-4 pb-10 sm:px-6 sm:pt-6 sm:pb-12">
      {/* Compact Top Navigation Bar */}
      <div className="flex items-center justify-between gap-3">
        <a
          href="/"
          onClick={handleBackClick}
          className="inline-flex items-center gap-1.5 rounded-full  px-3.5 py-2 text-xs font-semibold text-[#141414] shadow-xs transition-all hover:-translate-x-0.5 hover:border-[#4355A5]/50 hover:text-[#4355A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4355A5]/60 sm:px-4 sm:py-2 sm:text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.25} />
          Back
        </a>

        <a
          href="/"
          onClick={handleBackClick}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4355A5]/60"
        >
          <img
            src="/logo.png"
            alt="Entrain Growth Partners"
            width={337}
            height={90}
            className="h-8 w-auto select-none sm:h-10"
          />
        </a>

        <div className="w-[72px] sm:w-[84px]" aria-hidden="true" />
      </div>

      {/* Centered Coming Soon Card */}
      <main className="flex flex-1 flex-col items-center justify-center py-8">
        <div className="w-full max-w-lg rounded-3xl   p-2  sm:p-2.5">
          <div className="flex flex-col items-center rounded-2xl  px-6 py-10 text-center sm:px-10 sm:py-12">
            <div className="flex h-14 w-14 items-center justify-center rounded-full  text-[#4355A5] shadow-xs ring-2 ring-[#C7D2FE]">
              <Clock className="h-6 w-6" strokeWidth={2} />
            </div>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-widest text-[#4355A5]">
              Entrain Growth Partners
            </p>

            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#111113] sm:text-4xl">
              Coming Soon
            </h1>

            <div
              aria-hidden="true"
              className="mx-auto mt-3 h-[2px] w-20 rounded-full bg-gradient-to-r from-[#4355A5] to-[#141414]"
            />

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#52525B] sm:text-sm">
              Our curated agency catalog is currently being updated. Check back soon to explore our latest work and offerings.
            </p>
          </div>

          <div className="flex justify-center px-4 py-4">
            <a
              href="/"
              onClick={handleBackClick}
              className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#4355A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4355A5] focus-visible:ring-offset-2 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Explore Links
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
