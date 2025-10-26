import Image from "next/image";
import type { GiftIdea } from "@/data/gifts";

type GiftCardProps = {
  gift: GiftIdea;
};

function PriceBadge({ tier }: { tier: GiftIdea["priceTier"] }) {
  const labelMap: Record<GiftIdea["priceTier"], string> = {
    $: "Under $50",
    $$: "$50 - $200",
    $$$: "Premium",
  };

  return (
    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
      {labelMap[tier]}
    </span>
  );
}

export function GiftCard({ gift }: GiftCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={gift.image}
          alt={gift.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
        <div className="absolute bottom-4 left-4 flex items-center gap-3 text-xs font-semibold text-white">
          <span className="rounded-full bg-white/10 px-4 py-1 uppercase tracking-[0.2em]">
            {gift.category}
          </span>
          <PriceBadge tier={gift.priceTier} />
        </div>
      </div>

      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-white">{gift.name}</h3>
            <p className="text-sm text-slate-200/80">For {gift.recipient}</p>
          </div>
          <span className="rounded-lg bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100">
            ${gift.price}
          </span>
        </div>
        <p className="text-sm text-slate-200/90">{gift.description}</p>
        <p className="rounded-xl bg-white/5 p-4 text-sm text-slate-200/80">
          {gift.highlight}
        </p>
        <div className="flex flex-wrap gap-2">
          {gift.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-200/75"
            >
              #{tag}
            </span>
          ))}
        </div>
        <a
          href={gift.link}
          className="inline-flex items-center gap-2 text-sm font-semibold text-rose-200 transition hover:text-rose-100"
        >
          View Details
          <span aria-hidden className="text-base">→</span>
        </a>
      </div>
    </article>
  );
}
