export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-slate-950/90 py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 text-sm text-slate-300/80 md:flex-row">
        <div className="space-y-3">
          <div className="rounded-full border border-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
            Gifted
          </div>
          <p>
            Bespoke gifting studio crafting sensory-rich moments for humans, teams, and communities.
          </p>
        </div>
        <div className="grid gap-6 text-sm sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Explore
            </p>
            <ul className="mt-3 space-y-2">
              <li><a className="transition hover:text-white" href="#gift-finder">Gift Finder</a></li>
              <li><a className="transition hover:text-white" href="#collections">Curations</a></li>
              <li><a className="transition hover:text-white" href="#experiences">Experiences</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Services
            </p>
            <ul className="mt-3 space-y-2">
              <li><a className="transition hover:text-white" href="#concierge">Concierge</a></li>
              <li><a className="transition hover:text-white" href="#testimonials">Client Stories</a></li>
              <li><a className="transition hover:text-white" href="#newsletter">Inspiration</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Connect
            </p>
            <ul className="mt-3 space-y-2">
              <li><a className="transition hover:text-white" href="mailto:concierge@gifted.studio">Email Concierge</a></li>
              <li><a className="transition hover:text-white" href="https://instagram.com">Instagram</a></li>
              <li><a className="transition hover:text-white" href="https://www.linkedin.com">LinkedIn</a></li>
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-slate-500/80">
        © {new Date().getFullYear()} Gifted Studio. Crafted with intention.
      </p>
    </footer>
  );
}
