"use client";

import { ArrowUpRight, Coffee, Sparkles, Wrench } from "lucide-react";
import type { Dictionary } from "@/lib/locales";

export function ContactFunnel({ dictionary }: { dictionary: Dictionary }) {
  const options = [
    {
      title: dictionary["contact.funnel.service"],
      kicker: "CAFIXO",
      body: dictionary["contact.funnel.service.description"],
      href: "https://cafixo.pl/services",
      icon: Wrench,
    },
    {
      title: dictionary["contact.funnel.machine"],
      kicker: "NCOFFEE",
      body: dictionary["contact.funnel.machine.description"],
      href: "https://www.ncoffee.pl/products/ekspresy",
      icon: Coffee,
    },
    {
      title: dictionary["contact.funnel.coffee"],
      kicker: "NCOFFEE",
      body: dictionary["contact.funnel.coffee.description"],
      href: "https://www.ncoffee.pl/products/kawa",
      icon: Coffee,
    },
    {
      title: dictionary["contact.funnel.chemistry"],
      kicker: "NCOFFEE",
      body: dictionary["contact.funnel.chemistry.description"],
      href: "https://www.ncoffee.pl/products/chemia",
      icon: Sparkles,
    },
  ] as const;

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">{dictionary["brand"]} / {dictionary["nav.contact"]?.toUpperCase() ?? dictionary["nav.contact"]}</p>
        <h2 className="display mt-3 text-4xl md:text-5xl">{dictionary["contact.funnel.title"]}</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-muted">{dictionary["contact.funnel.description"]}</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {options.map(({ title, kicker, body, href, icon: Icon }) => (
          <a key={title} href={href} target="_blank" rel="noreferrer" className="group flex flex-col overflow-hidden rounded-3xl border border-(--line) bg-(--surface) transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(16,16,16,0.08)]">
            <div className="relative flex aspect-4/3 items-center justify-center p-2">
              <div className="relative h-full w-full overflow-hidden rounded-[1.25rem]">
                <div className="absolute inset-4 rounded-2xl border border-black/5 bg-white/80 dark:border-white/10 dark:bg-[#151517]/90" />
                <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#d9212e] text-white shadow-[0_18px_30px_rgba(217,33,46,0.25)] ring-4 ring-white/35 dark:ring-[#101010]/40">
                  <Icon size={30} />
                </div>
                <div className="absolute bottom-4 left-4 m-2 rounded-full border border-black/10 bg-[#f7f3ee] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.18em] text-[#101010] shadow-sm dark:border-white/10 dark:bg-white/90">
                  {kicker}
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#d9212e]">{kicker}</p>
              <h3 className="display mt-3 text-2xl md:text-3xl">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-(--muted)">{body}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#d9212e]">{dictionary["contact.funnel.cta"]}<ArrowUpRight size={16} /></span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function ContactForm({ dictionary, locale }: { dictionary: Dictionary; locale: string }) {
  void locale;
  return <ContactFunnel dictionary={dictionary} />;
}
