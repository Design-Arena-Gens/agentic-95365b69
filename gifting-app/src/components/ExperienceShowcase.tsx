import Image from "next/image";
import { experiencePackages } from "@/data/gifts";

export function ExperienceShowcase() {
  return (
    <section
      id="experiences"
      className="mx-auto mt-24 max-w-6xl rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent p-10 shadow-[0_80px_120px_-80px_rgba(236,72,153,0.5)] backdrop-blur"
    >
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-200">
            Elevated escapes
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Transform moments into destination-worthy memories
          </h2>
          <p className="text-base text-slate-200/80">
            From skyline tastings to aurora expeditions, our experiential gifting portfolio is choreographed by cultural insiders and sustainability stewards.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-200/70">
          <span>✓ Dedicated experience producer</span>
          <span>✓ 24/7 travel concierge</span>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {experiencePackages.map((experience) => (
          <article
            key={experience.id}
            className="relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5"
          >
            <div className="relative h-64">
              <Image
                src={experience.image}
                alt={experience.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent" />
              <div className="absolute left-4 top-4 space-y-2 text-xs font-semibold text-white">
                <span className="rounded-full bg-white/10 px-3 py-1 uppercase tracking-[0.2em]">
                  {experience.location}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1">
                  {experience.duration}
                </span>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-4 p-6">
              <h3 className="text-xl font-semibold text-white">
                {experience.title}
              </h3>
              <p className="text-sm text-slate-200/80">
                {experience.description}
              </p>
              <div className="mt-auto flex items-center justify-between text-sm font-semibold text-slate-100">
                <span>{experience.price}</span>
                <a
                  href="#concierge"
                  className="inline-flex items-center gap-2 text-rose-100 transition hover:text-white"
                >
                  Reserve now
                  <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
