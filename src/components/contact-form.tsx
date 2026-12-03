"use client";

import { ArrowUpRight, Coffee, Sparkles, Wrench } from "lucide-react";
import type { Dictionary } from "@/lib/locales";

const options = [
  {
    title: "Serwis ekspresu",
    kicker: "CAFIXO",
    body: "Diagnoza, naprawa gwarancyjna, czyszczenie i konserwacja urządzeń 4SWISS.",
    href: "https://cafixo.pl/services",
    icon: Wrench,
  },
  {
    title: "Kup ekspres",
    kicker: "NCOFFEE",
    body: "Sprawdź automaty do kawy 4SWISS i wybierz model dopasowany do Twojej przestrzeni.",
    href: "https://www.ncoffee.pl/products/ekspresy",
    icon: Coffee,
  },
  {
    title: "Kup kawę",
    kicker: "NCOFFEE",
    body: "Poznaj mieszanki i ziarniste profile najlepszej kawy do ekspresów ciśnieniowych.",
    href: "https://www.ncoffee.pl/products/kawa",
    icon: Coffee,
  },
  {
    title: "Chemia do pielęgnacji",
    kicker: "NCOFFEE",
    body: "Środki czystości i preparaty do prawidłowego dbania o ekspres i jego wydajność.",
    href: "https://www.ncoffee.pl/products/chemia",
    icon: Sparkles,
  },
] as const;

export function ContactFunnel() {
  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">4SWISS / KONTAKT</p>
        <h2 className="display mt-3 text-4xl md:text-5xl">W czym możemy pomóc?</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-muted">Wybierz temat, a przejdziesz do właściwej ścieżki obsługi — serwisu albo zakupu ekspresu, kawy lub chemii do pielęgnacji.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {options.map(({ title, kicker, body, href, icon: Icon }) => (
          <a key={title} href={href} target="_blank" rel="noreferrer" className="group flex flex-col overflow-hidden rounded-3xl border border-(--line) bg-(--surface) transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(16,16,16,0.08)]">
            <div className="relative flex aspect-4/3 items-center justify-center p-2">
              <div className="relative h-full w-full overflow-hidden rounded-[1.25rem]">
                <div className="absolute inset-4 rounded-2xl border border-black/5 bg-white/60" />
                <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#d9212e] text-white shadow-[0_18px_30px_rgba(217,33,46,0.25)]">
                  <Icon size={30} />
                </div>
                <div className="absolute bottom-4 left-4 m-2 rounded-full border border-black/10 bg-white/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.18em] text-(--ink)">
                  {kicker}
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#d9212e]">{kicker}</p>
              <h3 className="display mt-3 text-2xl md:text-3xl">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-(--muted)">{body}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#d9212e]">Przejdź dalej<ArrowUpRight size={16} /></span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function ContactForm(props: { dictionary: Dictionary; locale: string }) {
  void props;
  return <ContactFunnel />;
}
