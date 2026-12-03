"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

export type CoffeeProduct = {
  name: string;
  subtitle: string;
  body: string;
  ratings: [string, number][];
  images: { src: string; label: string }[];
  note: string;
};

export function CoffeeCard({ coffee, labels }: { coffee: CoffeeProduct; labels?: { prev: string; next: string; packaging: string; buy: string } }) {
  const [index, setIndex] = useState(0);
  const count = coffee.images.length;
  const current = coffee.images[index];
  const go = (step: number) => setIndex((index + step + count) % count);
  const prevLabel = labels?.prev ?? "Previous photo";
  const nextLabel = labels?.next ?? "Next photo";
  const packagingLabel = labels?.packaging ?? "Packing: 250 g and 1 kg";
  const buyLabel = labels?.buy ?? "Buy on ncoffee.pl";

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-(--line) bg-(--surface) transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(16,16,16,0.08)]">
      <div className="relative flex aspect-3/4 items-center justify-center bg-white p-6">
        <Image
          key={current.src}
          src={current.src}
          alt={`${coffee.name} ${current.label}`}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-contain p-6"
        />
        {count > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label={prevLabel} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#101010] shadow hover:bg-white">
              <ChevronLeft size={18}/>
            </button>
            <button type="button" onClick={() => go(1)} aria-label={nextLabel} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#101010] shadow hover:bg-white">
              <ChevronRight size={18}/>
            </button>
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#101010]/80 px-3 py-1 text-xs font-semibold text-white">
              {current.label} · {index + 1}/{count}
            </span>
          </>
        )}
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="font-mono text-xs uppercase tracking-[.2em] text-[#d9212e]">{coffee.subtitle}</p>
        <h2 className="display mt-3 text-3xl text-(--ink)">{coffee.name}</h2>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[.14em] text-(--muted)">{packagingLabel}</p>
        <p className="mt-5 flex-1 text-sm leading-7 text-(--muted)">{coffee.body}</p>
        <dl className="mt-6 space-y-3">
          {coffee.ratings.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-3 text-xs">
              <dt className="font-semibold uppercase tracking-[.12em] text-(--muted)">{label}</dt>
              <dd className="flex gap-1" aria-label={`${value}/5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={`h-2 w-4 rounded-full ${i < value ? "bg-[#d9212e]" : "bg-(--line)"}`}/>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-xs text-(--muted)">{coffee.note}</p>
        <a href="https://ncoffee.pl/" target="_blank" rel="noreferrer" className="button-primary mt-7 w-full justify-center">{buyLabel}<ArrowUpRight size={17}/></a>
      </div>
    </article>
  );
}
