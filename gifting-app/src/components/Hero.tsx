import Image from "next/image";

const heroHighlights = [
  "Personalized gifting intelligence",
  "Ethically sourced artisan network",
  "Delivery in 200+ cities",
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 pt-20 text-center text-white"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-x-0 -top-32 h-96 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.35)_0,_rgba(15,23,42,0)_70%)]" />
      </div>
      <span className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
        Modern gifting studio
      </span>
      <h1 className="max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
        Gift moments that feel curated, cultured, and impossibly personal
      </h1>
      <p className="max-w-2xl text-base text-slate-200/80 md:text-lg">
        Gifted is your concierge for design-led presents, from intimate gestures to bold brand moments. We align insight, impact, and aesthetics to deliver unforgettable reveals.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          href="#gift-finder"
          className="rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/30 transition hover:shadow-rose-500/50"
        >
          Explore gift library
        </a>
        <a
          href="#concierge"
          className="rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white/80 transition hover:border-white hover:text-white"
        >
          Talk to concierge
        </a>
      </div>

      <div className="grid w-full gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_40px_80px_-60px_rgba(56,189,248,0.55)] backdrop-blur sm:grid-cols-3">
        {heroHighlights.map((highlight) => (
          <div
            key={highlight}
            className="rounded-2xl bg-slate-950/60 p-4 text-sm text-slate-200/80"
          >
            {highlight}
          </div>
        ))}
      </div>

      <div className="relative w-full overflow-hidden rounded-[2.75rem] border border-white/10">
        <Image
          src="https://images.unsplash.com/photo-1511288599420-4c4b799c140d?auto=format&fit=crop&w=1600&q=80"
          alt="Gift assortment"
          width={1600}
          height={900}
          className="h-full w-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent" />
        <div className="absolute bottom-6 left-6 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-white">
          <span className="rounded-full bg-white/10 px-4 py-1">For teams</span>
          <span className="rounded-full bg-white/10 px-4 py-1">For humans</span>
          <span className="rounded-full bg-white/10 px-4 py-1">For impact</span>
        </div>
      </div>
    </section>
  );
}
