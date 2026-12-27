export default function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 pt-8 pb-14 sm:px-8 lg:min-h-[calc(100dvh-72px)] lg:grid-cols-[5fr_7fr] lg:gap-14 lg:py-10">
      <div className="arrive">
        <h1 className="text-4xl leading-[1.04] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Soft trims and NVH solutions
        </h1>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-soft">
          Performance in motion, for seamless rides. Nonwoven parts for passenger and commercial vehicles.
        </p>
        <a
          href="#vehicles"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-7 font-medium text-white transition-colors hover:bg-brand active:translate-y-px"
        >
          Explore the vehicle
        </a>
      </div>
      <video
        className="arrive aspect-[4/3] w-full rounded-3xl bg-well object-cover shadow-lift [animation-delay:120ms] lg:aspect-auto lg:h-[min(72dvh,640px)]"
        src="/assets/supreme_group_assets/automotive.224e7418884105595114.mp4"
        aria-label="Robots handling moulded trim parts on a Supreme Group production line"
        autoPlay
        loop
        muted
        playsInline
      />
    </section>
  );
}
