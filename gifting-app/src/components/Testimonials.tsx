import Image from "next/image";
import { testimonials } from "@/data/gifts";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="mx-auto mt-24 max-w-6xl rounded-[2.5rem] border border-white/10 bg-white/[0.03] p-10 backdrop-blur"
    >
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-1">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-violet-200">
            Trusted by brands that care
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            <span className="text-white/90">
              &ldquo;Finally, a gifting partner who understands nuance&rdquo;
            </span>
          </h2>
          <p className="text-base text-slate-200/80">
            From cultural tastemakers to global teams, we craft gifting experiences that feel personal, purposeful, and perfectly timed.
          </p>
        </div>

        <div className="lg:col-span-2">
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.id}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-slate-200/90"
              >
                <p className="text-sm leading-relaxed">
                  “{testimonial.message}”
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-slate-300/80">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
