import { conciergeHighlights } from "@/data/gifts";

export function ConciergeCallout() {
  return (
    <section
      id="concierge"
      className="mx-auto mt-24 max-w-5xl rounded-[2.75rem] border border-white/10 bg-gradient-to-r from-rose-600/40 via-fuchsia-500/30 to-indigo-500/40 p-10 text-center text-white shadow-[0_100px_160px_-100px_rgba(255,72,155,0.65)]"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/70">
        Concierge studio
      </p>
      <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
        Let our gifting architects orchestrate your next moment
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base text-white/80">
        Submit a brief and our team will translate your brand, budget, and timeline into bespoke gifting concepts, ready to ship globally within 10 days.
      </p>

      <div className="mt-8 grid gap-6 text-left sm:grid-cols-3">
        {conciergeHighlights.map((highlight) => (
          <div
            key={highlight.title}
            className="rounded-3xl bg-white/10 p-6 text-sm text-white/80"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
              {highlight.title}
            </p>
            <p className="mt-3 leading-relaxed">{highlight.description}</p>
          </div>
        ))}
      </div>

      <form className="mt-10 grid gap-4 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto]">
        <input
          type="text"
          name="project"
          placeholder="Describe the experience you're envisioning"
          className="rounded-full border border-white/20 bg-white/15 px-5 py-3 text-sm text-white placeholder:text-white/60 focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/40"
        />
        <input
          type="email"
          name="email"
          placeholder="Work email"
          className="rounded-full border border-white/20 bg-white/15 px-5 py-3 text-sm text-white placeholder:text-white/60 focus:border-white/60 focus:outline-none focus:ring-2 focus:ring-white/40"
        />
        <button
          type="submit"
          className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
        >
          Request Concept Deck
        </button>
      </form>
    </section>
  );
}
