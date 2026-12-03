import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Coffee } from "lucide-react";
import { getDictionary, isLocale } from "@/lib/locales";
import { localizedPath } from "@/lib/routing";
import { notFound } from "next/navigation";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = await getDictionary(locale);
  return <>
    <section className="relative overflow-hidden bg-[#101010] text-white">
      <Image src="/images/slider_home-min.jpg" alt="4Swiss coffee experience" fill priority className="object-cover"/>
      <div className="grain absolute inset-0"/>
      <div className="container-site relative z-10 flex items-center py-24">
        <div className="max-w-4xl">
          <p className="eyebrow mb-7">{d["home.eyebrow"]}</p>
          <h1 className="display max-w-3xl text-6xl leading-[.92] sm:text-7xl lg:text-[7rem]">{d["home.title"]}</h1>
          <p className="mt-9 max-w-xl text-base leading-8 text-white/65 md:text-lg">{d["home.text"]}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={localizedPath(locale, "serwis")} className="button-primary">{d["home.primary"]}<ArrowRight size={17}/></Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-5 flex items-center gap-3 text-xs tracking-widest text-white/50"><ArrowDown size={14}/><span>{d["brand"]} / {new Date().getFullYear()}</span></div>
      </div>
    </section>

    <section className="border-b hairline bg-surface">
      <div className="container-site py-20 md:py-28">
        <p className="eyebrow mb-5">{d["brand"]} / {d["section.why.kicker"]}</p>
        <h2 className="display max-w-4xl text-5xl leading-none md:text-7xl">{d["section.why.title"]}</h2>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">{d["section.why.text"]}</p>
      </div>
    </section>

    <section className="container-site py-20 md:py-28">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-card p-8 md:p-10">
          <h3 className="display text-3xl md:text-4xl">{d["section.makers.title"]}</h3>
          <p className="mt-5 text-base leading-8 text-muted">{d["section.makers.text"]}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            [d["section.points.one.title"], d["section.points.one.text"]],
            [d["section.points.two.title"], d["section.points.two.text"]],
            [d["section.points.three.title"], d["section.points.three.text"]],
            [d["section.points.four.title"], d["section.points.four.text"]],
          ].map(([title, text]) => (
            <div key={String(title)} className="glass-card p-6 md:p-7">
              <h3 className="display text-2xl leading-tight">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="o_nas" className="container-site py-20 md:py-28">
      <div className="mb-10 flex items-center justify-between gap-4">
        <p className="eyebrow">{d["brand"]} / {d["nav.about"]}</p>
        <Link href="#kontakt" className="button-outline">{d["home.contact.link"]}<ArrowRight size={16}/></Link>
      </div>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="display text-5xl leading-none md:text-7xl">{d["about.title"]}</h2>
          <p className="mt-6 text-lg font-medium uppercase tracking-[.12em] text-[#d9212e]">{d["about.tagline"]}</p>
          <p className="mt-8 max-w-3xl text-base leading-8 text-muted">{d["about.text"]}</p>
        </div>
        <div className="glass-card p-8 md:p-10">
          <p className="text-base leading-8 text-muted">{d["about.story.one"]}</p>
          <p className="mt-6 text-base leading-8 text-muted">{d["about.story.two"]}</p>
        </div>
      </div>
    </section>

    <section id="kontakt" className="border-t hairline bg-surface">
      <div className="container-site grid gap-10 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="eyebrow mb-5">{d["brand"]} / {d["nav.contact"]}</p>
          <h2 className="display text-5xl leading-none md:text-6xl">{d["nav.contact"]}</h2>
          <h3 className="mt-8 text-3xl font-black tracking-[.12em] text-[#d9212e]">{d["brand"]}</h3>
          <div className="mt-8 space-y-5 text-base leading-7 text-muted">
            <p><strong className="font-semibold text-foreground">{d["contact.office"]}</strong><br/>{d["contact.address.line1"]}<br/>{d["contact.address.line2"]}<br/>{d["contact.hours"]}</p>
            <p>{d["contact.call.or.write"]}<br/><a href="tel:+48693810166" className="text-foreground">{d["contact.phone.value"]}</a><br/><a href="tel:+48693810244" className="text-foreground">(+48) 693 810 244</a><br/><a href={`mailto:${d["contact.email.value"]}`} className="text-foreground">{d["contact.email.value"]}</a></p>
          </div>
        </div>
        <div className="glass-card flex items-center justify-center p-8 md:p-12">
          <div className="max-w-md text-center">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d9212e]">{d["brand"]} / {d["nav.services"]}</p>
            <p className="mt-6 text-2xl font-semibold text-foreground">{d["home.contact.cta.text"]}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="tel:+48693810166" className="button-primary">{d["home.contact.call"]}</a>
              <Link href={localizedPath(locale, "kontakt")} className="button-outline">{d["home.contact.write"]}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>;
}
