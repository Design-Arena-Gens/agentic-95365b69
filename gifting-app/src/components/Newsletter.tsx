export function Newsletter() {
  return (
    <section
      id="newsletter"
      className="mx-auto mt-24 max-w-4xl rounded-[2.5rem] border border-white/10 bg-white/5 p-10 text-center text-white backdrop-blur"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/70">
        Gift signals
      </p>
      <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
        Get the monthly ritual report straight to your inbox
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base text-white/75">
        Discover emerging makers, cultural celebrations, and exclusive drops before they sell out. Delivered once a month by our gifting editors.
      </p>
      <form className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
        <input
          type="email"
          required
          placeholder="you@brand.com"
          className="w-full rounded-full border border-white/20 bg-white/[0.08] px-6 py-3 text-sm text-white placeholder:text-white/60 focus:border-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 sm:w-auto sm:min-w-[280px]"
        />
        <button
          type="submit"
          className="rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95"
        >
          Subscribe
        </button>
      </form>
      <p className="mt-4 text-xs text-white/55">
        Zero spam. Only thoughtful curation and invitations.
      </p>
    </section>
  );
}
