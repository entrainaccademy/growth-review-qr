export default function Hero() {
  return (
    <header className="relative z-10 mx-auto w-full max-w-4xl shrink-0 px-4 pt-1 pb-2 text-center sm:px-6 sm:pt-2 sm:pb-5 lg:pt-2 lg:pb-6">
      <img
        src="/logo.png"
        alt="Entrain Growth Partners"
        width={337}
        height={90}
        className="mx-auto mt-3 h-11 w-auto select-none sm:mt-6 sm:h-20 lg:mt-8 lg:h-24"
        decoding="async"
      />

      <h1 className="mt-1.5 text-[22px] leading-tight font-extrabold tracking-tight text-[#111113] sm:mt-3.5 sm:text-4xl lg:text-5xl">
        Explore Us Online
      </h1>

      <p className="mt-0.5 text-xs font-medium text-[#52525B] sm:mt-1.5 sm:text-base">
        Stay connected with Entrain Growth Partners.
      </p>

      <div
        aria-hidden="true"
        className="mx-auto mt-1.5 h-[2px] w-20 rounded-full bg-gradient-to-r from-[#4355A5] to-[#141414] sm:mt-3 sm:w-22"
      />
    </header>
  )
}
