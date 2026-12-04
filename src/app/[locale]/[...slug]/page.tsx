import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { ContactFunnel } from "@/components/contact-form";
import { CoffeeCard, type CoffeeProduct } from "@/components/coffee-card";
import { getDictionary, isLocale, locales } from "@/lib/locales";
import { localizedPath, pageSlugs } from "@/lib/routing";

export function generateStaticParams() {
  return locales.flatMap((locale) => pageSlugs.map((slug) => ({ locale, slug: [slug] })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string[] }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || slug.length !== 1 || !pageSlugs.some((page) => page === slug[0])) return {};
  const d = await getDictionary(locale);
  const titles: Record<string, string> = { serwis: d["nav.services"], "serwis-centralny-4swiss": d["nav.central"], ekspresy: d["nav.machines"], kawa: d["nav.coffee"], kontakt: d["nav.contact"], "o-nas": d["nav.about"] };
  return {
    title: titles[slug[0]],
    alternates: {
      canonical: localizedPath(locale, slug[0]),
      languages: Object.fromEntries(locales.map((item) => [item, localizedPath(item, slug[0])])),
    },
  };
}

const buildCoffeeProducts = (d: Record<string, string>): CoffeeProduct[] => [
  {
    name: "Black Intensive",
    subtitle: d["coffee.product.black.subtitle"],
    body: d["coffee.product.black.body"],
    ratings: [[d["coffee.product.ratings.acidity"], 2], [d["coffee.product.ratings.intensity"], 4], [d["coffee.product.ratings.roast"], 3], [d["coffee.product.ratings.aroma"], 4]],
    images: [
      { src: "/images/BlackIntensive250g.png", label: "250 g" },
      { src: "/images/BlackIntensive1000g.png", label: "1 kg" },
    ],
    note: d["coffee.product.black.note"],
  },
  {
    name: "White Sensitive",
    subtitle: d["coffee.product.white.subtitle"],
    body: d["coffee.product.white.body"],
    ratings: [[d["coffee.product.ratings.acidity"], 2], [d["coffee.product.ratings.intensity"], 3], [d["coffee.product.ratings.roast"], 2], [d["coffee.product.ratings.aroma"], 3]],
    images: [
      { src: "/images/WhiteSensitive250g.png", label: "250 g" },
      { src: "/images/WhiteSensitive1000g.png", label: "1 kg" },
    ],
    note: d["coffee.product.white.note"],
  },
  {
    name: "Vular Intensive",
    subtitle: d["coffee.product.vular.subtitle"],
    body: d["coffee.product.vular.body"],
    ratings: [[d["coffee.product.ratings.acidity"], 1], [d["coffee.product.ratings.intensity"], 5], [d["coffee.product.ratings.roast"], 3], [d["coffee.product.ratings.power"], 5]],
    images: [
      { src: "/images/VularIntensive250g.png", label: "250 g" },
      { src: "/images/VularIntensive1000g.png", label: "1 kg" },
    ],
    note: d["coffee.product.vular.note"],
  },
];

export default async function InnerPage({ params }: { params: Promise<{ locale: string; slug: string[] }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || slug.length !== 1 || !pageSlugs.some((page) => page === slug[0])) notFound();
  const d = await getDictionary(locale);
  const page = slug[0];
  const coffees = buildCoffeeProducts(d);
  const machineModels = [
    { name: "4Swiss Roma A10 PRO", subtitle: d["machines.product.pro.subtitle"], body: d["machines.product.pro.body"], cta: "https://ncoffee.pl/", img: "/images/ekspress_7.png" },
    { name: "4Swiss Roma A10 PRO Mini", subtitle: d["machines.product.proMini.subtitle"], body: d["machines.product.proMini.body"], cta: "https://ncoffee.pl/", img: "/images/ekspress_8.png" },
    { name: "4Swiss Roma A10 Home", subtitle: d["machines.product.home.subtitle"], body: d["machines.product.home.body"], cta: "https://ncoffee.pl/", img: "/images/ekspress_9.png" },
  ];

  if (page === "serwis" || page === "serwis-centralny-4swiss") return <>
    <PageHero kicker={d["service.page.hero.kicker"]} title={d["service.page.hero.title"]} text={d["service.page.hero.text"]}/>
    <section className="container-site py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: d["service.page.cards.diagnostic.title"],
            price: d["service.page.cards.diagnostic.price"],
            kicker: d["service.page.cards.diagnostic.kicker"],
            description: d["service.page.cards.diagnostic.description"],
            bullets: [
              d["service.page.cards.diagnostic.bullet.one"],
              d["service.page.cards.diagnostic.bullet.two"],
              d["service.page.cards.diagnostic.bullet.three"],
            ],
            href: "https://cafixo.pl/services/diagnostyka",
            downloadService: "diagnostic",
          },
          {
            title: d["service.page.cards.warranty.title"],
            price: d["service.page.cards.warranty.price"],
            kicker: d["service.page.cards.warranty.kicker"],
            description: d["service.page.cards.warranty.description"],
            bullets: [
              d["service.page.cards.warranty.bullet.one"],
              d["service.page.cards.warranty.bullet.two"],
              d["service.page.cards.warranty.bullet.three"],
              d["service.page.cards.warranty.bullet.four"],
              d["service.page.cards.warranty.bullet.five"],
              d["service.page.cards.warranty.bullet.six"],
            ],
            href: "https://cafixo.pl/services/naprawa-gwarancyjna",
            downloadService: "warrantyRepair",
          },
          {
            title: d["service.page.cards.cleaning.title"],
            price: d["service.page.cards.cleaning.price"],
            kicker: d["service.page.cards.cleaning.kicker"],
            description: d["service.page.cards.cleaning.description"],
            bullets: [
              d["service.page.cards.cleaning.bullet.one"],
              d["service.page.cards.cleaning.bullet.two"],
              d["service.page.cards.cleaning.bullet.three"],
              d["service.page.cards.cleaning.bullet.four"],
            ],
            href: "https://cafixo.pl/services/czyszczenie",
            downloadService: "cleaning",
          },
        ].map((service) => (
          <article key={service.title} className="flex flex-col overflow-hidden rounded-3xl border border-(--line) bg-(--surface) transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(16,16,16,0.08)]">
            <div className="relative flex aspect-4/3 items-center justify-center p-6">
              <div className="relative h-full w-full overflow-hidden rounded-[1.25rem] border border-black/5 ">
                <div className="absolute inset-4 rounded-2xl " />
                <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#d9212e] text-white shadow-[0_18px_30px_rgba(217,33,46,0.25)]">
                  {service.kicker === d["service.page.cards.diagnostic.kicker"] ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8"><path d="M14.7 6.3l3 3M7 17l-2.3 2.3a1 1 0 0 1-1.4-1.4L5.6 15.7M4 13.4l7.7-7.8a2 2 0 0 1 2.8 0l2.1 2.1a2 2 0 0 1 0 2.8L9 16.3" strokeLinecap="round" strokeLinejoin="round"/><path d="M6 18h12" strokeLinecap="round"/></svg> : service.kicker === d["service.page.cards.warranty.kicker"] ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8"><path d="M7 7h10v10H7z" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 3v4m4-4v4M6 11h12" strokeLinecap="round"/><path d="M9 15h6" strokeLinecap="round"/></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8"><path d="M12 2v6m0 8v6M4.93 4.93l4.24 4.24m6.6 6.6 4.24 4.24M2 12h6m8 0h6M4.93 19.07l4.24-4.24m6.6-6.6 4.24-4.24" strokeLinecap="round"/></svg>}
                </div>
                <div className="absolute bottom-4 left-4 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.18em] text-(--ink)">{service.kicker}</div>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-7">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#d9212e]">{service.kicker}</p>
              <h2 className="display mt-3 text-3xl text-(--ink)">{service.title}</h2>
              <p className="mt-2 text-lg font-semibold text-[#d9212e]">{service.price}</p>
              <p className="mt-4 text-sm leading-7 text-(--muted)">{service.description}</p>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-(--muted)">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9212e]"/><span>{bullet}</span></li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-3">
                <a href={service.href} target="_blank" rel="noreferrer" className="button-primary w-full justify-center">{d["service.page.cards.cta"]}<ArrowUpRight size={17}/></a>
                <a href={`/api/download-terms?service=${service.downloadService}&lang=${locale}`} className="button-outline w-full justify-center">{d["service.page.terms"]}</a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mb-12 mt-8 text-sm text-muted">{d["service.page.shop.line.before"]} <a href="https://ncoffee.pl/" target="_blank" rel="noreferrer" className="font-bold text-[#d9212e] underline underline-offset-4">{d["service.page.shop.link"]}</a></p>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-card p-8 md:p-10">
          <p className="eyebrow">{d["brand"]} / {d["nav.services"]}</p>
          <p className="mt-5 text-base leading-8 text-muted">{d["service.page.contact.note"]}</p>
          <div className="mt-8 space-y-4 text-base leading-7 text-muted">
            <p>{d["service.page.contact.hours"]}</p>
            <p>{d["service.page.contact.contact"]}<br/><a href="tel:+48693810166" className="text-foreground">{d["contact.phone.label"]}: {d["contact.phone.value"]}</a>, <a href="tel:+48693810244" className="text-foreground">(+48) 693 810 244</a><br/><a href={`mailto:${d["contact.email.value"]}`} className="text-foreground">{d["contact.email.label"]}: {d["contact.email.value"]}</a></p>
          </div>
          <a href="https://www.4swisstrade.pl/wp-content/uploads/2022/05/regulamin-serwisu.pdf" target="_blank" rel="noreferrer" className="button-primary mt-8">{d["service.page.terms"]}<ArrowUpRight size={17}/></a>
        </div>
        <div className="glass-card p-8 md:p-10">
          <p className="eyebrow">{d["service.page.pricing.kicker"]}</p>
          <h2 className="display mt-4 text-3xl md:text-4xl">{d["service.page.pricing.title"]}</h2>
          <p className="mt-5 text-base leading-8 text-muted">{d["service.page.pricing.text"]}</p>
        </div>
      </div>
      <section id="kontakt" className="mt-20 border-t hairline pt-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
              <p className="eyebrow">{d["brand"]} / {d["nav.contact"]}</p>
              <h2 className="display mt-3 text-4xl md:text-5xl">{d["nav.contact"]}</h2>
              <p className="mt-6 text-base leading-8 text-muted">{d["brand"]}<br/>{d["contact.address.line1"]}<br/>{d["contact.address.line2"]}<br/>{d["contact.hours"]}</p>
          </div>
          <div className="space-y-4 text-base leading-7 text-muted">
              <p>{d["contact.call.or.write"]}<br/><a href="tel:+48693810166" className="text-foreground">{d["contact.phone.value"]}</a><br/><a href="tel:+48693810244" className="text-foreground">(+48) 693 810 244</a><br/><a href={`mailto:${d["contact.email.value"]}`} className="text-foreground">{d["contact.email.value"]}</a></p>
              <Link href={localizedPath(locale, "kontakt")} className="button-outline">{d["contact.funnel.cta"]}</Link>
          </div>
        </div>
      </section>
    </section>
  </>;

  if (page === "ekspresy") return <>
    <PageHero kicker={`${d["brand"]} / ${(d["nav.machines"] ?? "Ekspresy").toUpperCase()}`} title={d["machines.title"]} text={d["machines.text"]}/>
    <section className="container-site py-20 md:py-28">
      <div className="mb-12 grid gap-4 md:grid-cols-2">
        <a href="https://ncoffee.pl/" target="_blank" rel="noreferrer" className="cta-card flex items-center justify-between gap-3 px-6 py-5 text-sm font-bold">
          <span>{d["machines.shop"]}</span>
          <ArrowUpRight size={16}/>
        </a>
        <a href="https://cafixo.pl/services" target="_blank" rel="noreferrer" className="cta-card flex items-center justify-between gap-3 px-6 py-5 text-sm font-bold">
          <span>{d["machines.service"]}</span>
          <ArrowUpRight size={16}/>
        </a>
      </div>
      <div className="glass-card p-8 md:p-10">
        <p className="text-base leading-8 text-muted">{d["machines.story.one"]}</p>
        <p className="mt-6 text-base leading-8 text-muted">{d["machines.story.two"]}</p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {machineModels.map((model) => (
          <article key={model.name} className="service-card overflow-hidden">
            <div className="relative aspect-4/3 bg-white">
              <Image src={model.img} alt={model.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-contain p-6"/>
            </div>
            <div className="p-7">
              <p className="font-mono text-xs uppercase tracking-[.2em] text-[#d9212e]">{model.subtitle}</p>
              <h2 className="display mt-4 text-3xl md:text-4xl">{model.name}</h2>
              <p className="mt-5 text-base leading-8 text-muted">{model.body}</p>
              <a href={model.cta} target="_blank" rel="noreferrer" className="button-primary mt-8">{d["machines.product.cta"]}<ArrowUpRight size={17}/></a>
            </div>
          </article>
        ))}
      </div>
    </section>
    <section id="kontakt" className="border-t hairline bg-surface">
      <div className="container-site grid gap-8 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="eyebrow">{d["brand"]} / {d["nav.contact"]}</p>
          <h2 className="display mt-3 text-4xl md:text-5xl">{d["nav.contact"]}</h2>
          <p className="mt-6 text-base leading-8 text-muted">{d["brand"]}<br/>{d["contact.address.line1"]}<br/>{d["contact.address.line2"]}<br/>{d["contact.hours"]}</p>
        </div>
        <div className="space-y-4 text-base leading-7 text-muted">
          <p>{d["contact.call.or.write"]}<br/><a href="tel:+48693810166" className="text-foreground">{d["contact.phone.value"]}</a><br/><a href="tel:+48693810244" className="text-foreground">(+48) 693 810 244</a><br/><a href={`mailto:${d["contact.email.value"]}`} className="text-foreground">{d["contact.email.value"]}</a></p>
          <Link href={localizedPath(locale, "kontakt")} className="button-outline">{d["contact.funnel.cta"]}</Link>
        </div>
      </div>
    </section>
  </>;

  if (page === "kawa") return <>
    <PageHero kicker={`${d["brand"]} / ${(d["nav.coffee"] ?? "Kawa").toUpperCase()}`} title={d["coffee.title"]}/>
    <section className="container-site py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-3">
        {coffees.map((coffee) => <CoffeeCard key={coffee.name} coffee={coffee} labels={{ prev: d["coffee.card.prev"], next: d["coffee.card.next"], packaging: d["coffee.packaging"], buy: d["coffee.buy"] }} />)}
      </div>
    </section>
    <section id="kontakt" className="border-t hairline bg-surface">
      <div className="container-site grid gap-8 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="eyebrow">{d["brand"]} / {d["nav.contact"]}</p>
          <h2 className="display mt-3 text-4xl md:text-5xl">{d["nav.contact"]}</h2>
          <p className="mt-6 text-base leading-8 text-muted">{d["brand"]}<br/>{d["contact.address.line1"]}<br/>{d["contact.address.line2"]}<br/>{d["contact.hours"]}</p>
        </div>
        <div className="space-y-4 text-base leading-7 text-muted">
          <p>{d["contact.call.or.write"]}<br/><a href="tel:+48693810166" className="text-foreground">{d["contact.phone.value"]}</a><br/><a href="tel:+48693810244" className="text-foreground">(+48) 693 810 244</a><br/><a href={`mailto:${d["contact.email.value"]}`} className="text-foreground">{d["contact.email.value"]}</a></p>
          <Link href={localizedPath(locale, "kontakt")} className="button-outline">{d["contact.funnel.cta"]}</Link>
        </div>
      </div>
    </section>
  </>;

  if (page === "kontakt") return <><PageHero kicker={d["contact.kicker"]} title={d["contact.title"]}/><section id="kontakt" className="container-site py-20 md:py-28"><div className="mb-14 max-w-xl"><h2 className="display text-4xl">{d["brand"]}</h2><div className="mt-8 space-y-6 text-sm leading-7 text-muted"><p className="flex gap-3"><MapPin size={18} className="mt-1 shrink-0 text-[#d9212e]"/>{d["contact.address.line1"]}<br/>{d["contact.address.line2"]}</p><p className="flex gap-3"><Phone size={18} className="mt-1 shrink-0 text-[#d9212e]"/><a href="tel:+48693810166">{d["contact.phone.value"]}</a></p><p>{d["contact.email.value"]}<br/>{d["contact.hours"]}</p></div></div><ContactFunnel dictionary={d} /></section></>;

  if (page === "o-nas") return <><PageHero kicker={d["about.kicker"]} title={d["about.title"]} text={d["about.text"]}/><section className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-2"><Image src="/images/ekspress_7.png" alt="4Swiss coffee" width={439} height={592} sizes="(max-width: 768px) 100vw, 440px" className="mx-auto w-full max-w-85 object-contain sm:max-w-105 lg:h-140 lg:w-auto"/><div className="self-center"><p className="display text-4xl leading-tight">{d["section.complete.text"]}</p><div className="red-rule my-8"/><p className="max-w-xl leading-8 text-muted">{d["section.team.text"]}</p><Link href={localizedPath(locale, "serwis")} className="button-primary mt-8">{d["home.secondary"]}<ArrowUpRight size={17}/></Link></div></section></>;

  return <><PageHero kicker={d["service.central.hero.kicker"]} title={d["service.central.hero.title"]} text={d["service.central.hero.text"]}/><section className="container-site py-20 md:py-28">
    <div className="mb-8 grid gap-3 md:grid-cols-3">
      <a href="https://cafixo.pl/services/naprawa-gwarancyjna" target="_blank" rel="noreferrer" className="cta-card"><span>{d["service.central.report"]}</span><ArrowUpRight size={16} className="text-[#d9212e]"/></a>
      <a href="https://cafixo.pl/services/diagnostyka" target="_blank" rel="noreferrer" className="cta-card"><span>{d["service.central.diagnostic"]}</span><ArrowUpRight size={16} className="text-[#d9212e]"/></a>
      <a href="https://cafixo.pl/services/czyszczenie" target="_blank" rel="noreferrer" className="cta-card"><span>{d["service.central.cleaning"]}</span><ArrowUpRight size={16} className="text-[#d9212e]"/></a>
    </div>
    <p className="mb-8 text-sm text-muted">{d["service.central.shop.line"]} <a href="https://ncoffee.pl/" target="_blank" rel="noreferrer" className="text-[#d9212e] underline underline-offset-4">{d["service.central.shop.link"]}</a></p>
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="glass-card p-8 md:p-10"><p className="eyebrow">{d["brand"]} / {d["nav.central"]}</p><p className="mt-6 text-base leading-8 text-muted">{d["service.central.hours"]}<br/>{d["service.central.phone"]}</p><p className="mt-6 text-base leading-8 text-muted">{d["service.central.description"]}</p></div>
      <div className="glass-card p-8 md:p-10"><p className="eyebrow">{d["service.central.pricing.kicker"]}</p><ul className="mt-6 space-y-4 text-base leading-7 text-muted"><li><strong className="text-foreground">{d["service.central.price.diagnostic.label"]}</strong> {d["service.central.price.diagnostic.value"]}<br/><span className="text-sm">{d["service.central.price.diagnostic.note"]}</span></li><li><strong className="text-foreground">{d["service.central.price.cleaning.label"]}</strong> {d["service.central.price.cleaning.value"]}<br/><span className="text-sm">{d["service.central.price.cleaning.note"]}</span></li></ul></div>
    </div>
  </section></>;
}

function PageHero({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return <section className="relative overflow-hidden border-b hairline"><div className="grain absolute inset-0 opacity-50"/><div className="container-site relative py-24 md:py-32"><p className="eyebrow mb-6">{kicker}</p><h1 className="display max-w-5xl text-5xl leading-[.98] md:text-8xl">{title}</h1>{text && <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">{text}</p>}<div className="red-rule mt-12 max-w-md"/></div></section>;
}
