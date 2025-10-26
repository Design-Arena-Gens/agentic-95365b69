import Image from "next/image";
import { giftCollections } from "@/data/gifts";

export function GiftCollections() {
  return (
    <section id="collections" className="mx-auto mt-24 max-w-6xl">
      <div className="flex flex-col gap-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-rose-200">
          Curated rituals
        </p>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Bundle signature pieces into unforgettable gifting stories
        </h2>
        <p className="mx-auto max-w-2xl text-base text-slate-200/80">
          Start with a mood and we layer textures, flavors, and experiences to build a gift journey that unfolds in chapters.
        </p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {giftCollections.map((collection) => (
          <article
            key={collection.id}
            className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 shadow-[0_60px_120px_-60px_rgba(79,70,229,0.45)] backdrop-blur"
          >
            <div className="relative h-56">
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                {collection.mood}
              </span>
            </div>

            <div className="space-y-4 p-6">
              <h3 className="text-xl font-semibold text-white">
                {collection.title}
              </h3>
              <p className="text-sm text-slate-200/80">{collection.description}</p>
              <ul className="space-y-2 text-sm text-slate-200/75">
                {collection.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span aria-hidden className="text-rose-200">✶</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="#concierge"
                className="inline-flex items-center gap-2 text-sm font-semibold text-rose-100 transition hover:text-white"
              >
                Build this story
                <span aria-hidden>→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
