/** The factory floor, full width, with its two lines of copy underneath. */
export default function Production() {
  return (
    <section className="bg-panel py-16 lg:py-24" aria-labelledby="production-title">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <video
          className="aspect-[4/3] w-full rounded-3xl bg-well object-cover sm:aspect-[21/9]"
          src="/assets/supreme_group_assets/automotive.224e7418884105595114.mp4"
          aria-label="Robots handling moulded trim parts on a Supreme Group production line"
          autoPlay
          loop
          muted
          playsInline
        />
        <h2 id="production-title" className="mt-10 max-w-[22ch] text-4xl leading-[1.06] font-semibold tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl">
          Evolving the drive with 360-degree nonwoven solutions
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-soft">
          Performance in motion, for seamless rides. Nonwoven parts for passenger and commercial vehicles.
        </p>
      </div>
    </section>
  );
}
