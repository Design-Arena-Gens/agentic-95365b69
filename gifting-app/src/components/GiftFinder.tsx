"use client";

import { useMemo, useState } from "react";
import { GiftCard } from "@/components/GiftCard";
import {
  categories,
  giftIdeas,
  moods,
  recipients,
  type PriceTier,
} from "@/data/gifts";

const priceFilters: { label: string; value: PriceTier | "All" }[] = [
  { label: "Any budget", value: "All" },
  { label: "Under $50", value: "$" },
  { label: "$50-$200", value: "$$" },
  { label: "Premium", value: "$$$" },
];

export function GiftFinder() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedRecipient, setSelectedRecipient] = useState("All");
  const [selectedMood, setSelectedMood] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState<PriceTier | "All">(
    "All",
  );

  const filteredGifts = useMemo(() => {
    return giftIdeas.filter((gift) => {
      const matchCategory =
        selectedCategory === "All" || gift.category === selectedCategory;
      const matchRecipient =
        selectedRecipient === "All" || gift.recipient === selectedRecipient;
      const matchMood =
        selectedMood === "All" || gift.moods.includes(selectedMood);
      const matchPrice =
        selectedPrice === "All" || gift.priceTier === selectedPrice;

      return matchCategory && matchRecipient && matchMood && matchPrice;
    });
  }, [selectedCategory, selectedMood, selectedPrice, selectedRecipient]);

  const curatedHighlights = filteredGifts.slice(0, 6);

  return (
    <section
      id="gift-finder"
      className="mx-auto mt-24 max-w-6xl rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-8 shadow-[0_80px_120px_-60px_rgba(15,23,42,0.7)] backdrop-blur lg:p-12"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-rose-200">
            Discover your perfect present
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Gift intelligence for every personality and moment
          </h2>
          <p className="text-base text-slate-200/80">
            Blend mood, budget, and recipient insights to surface unexpected, design-led gifts that feel handpicked.
          </p>
        </div>
        <div className="flex gap-3 text-sm">
          <span className="rounded-full bg-emerald-400/10 px-4 py-2 font-medium text-emerald-200">
            1800+ artisan partners
          </span>
          <span className="rounded-full bg-sky-400/10 px-4 py-2 font-medium text-sky-200">
            Carbon neutral delivery
          </span>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-4">
        <FilterPills
          label="Category"
          options={categories}
          active={selectedCategory}
          onChange={setSelectedCategory}
        />
        <FilterPills
          label="Recipient"
          options={["All", ...recipients]}
          active={selectedRecipient}
          onChange={setSelectedRecipient}
        />
        <FilterPills
          label="Energy"
          options={["All", ...moods]}
          active={selectedMood}
          onChange={setSelectedMood}
        />
        <PriceFilter
          active={selectedPrice}
          onChange={setSelectedPrice}
        />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {curatedHighlights.length === 0 ? (
          <EmptyState reset={() => {
            setSelectedCategory("All");
            setSelectedMood("All");
            setSelectedRecipient("All");
            setSelectedPrice("All");
          }} />
        ) : (
          curatedHighlights.map((gift) => <GiftCard key={gift.id} gift={gift} />)
        )}
      </div>
    </section>
  );
}

type FilterPillsProps = {
  label: string;
  options: string[];
  active: string;
  onChange: (value: string) => void;
};

function FilterPills({ label, options, active, onChange }: FilterPillsProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
        {label}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = active === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(isActive ? "All" : option)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                isActive
                  ? "bg-rose-500 text-white shadow-lg shadow-rose-500/40"
                  : "bg-white/5 text-slate-200/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

type PriceFilterProps = {
  active: PriceTier | "All";
  onChange: (price: PriceTier | "All") => void;
};

function PriceFilter({ active, onChange }: PriceFilterProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
        Budget
      </p>
      <div className="mt-4 grid gap-2">
        {priceFilters.map((filter) => {
          const isActive = active === filter.value;
          return (
            <button
              key={filter.label}
              type="button"
              onClick={() => onChange(isActive ? "All" : filter.value)}
              className={`flex items-center justify-between rounded-2xl px-4 py-3 text-xs font-semibold transition ${
                isActive
                  ? "bg-indigo-500/90 text-white shadow-lg shadow-indigo-500/40"
                  : "bg-white/5 text-slate-200/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              {filter.label}
              {isActive && <span aria-hidden>✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function EmptyState({ reset }: { reset: () => void }) {
  return (
    <div className="col-span-full rounded-3xl border border-white/10 bg-white/[0.02] p-10 text-center text-slate-200/80">
      <p className="text-lg font-semibold text-white">
        Let us recalibrate your gifting brief
      </p>
      <p className="mt-2 text-sm">
        Adjust your filters or invite our concierge team to handpick options tailored to your brief.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 px-6 py-2 text-sm font-semibold text-white"
      >
        Reset filters
      </button>
    </div>
  );
}
