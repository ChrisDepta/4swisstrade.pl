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
            <Link href={localizedPath(locale, "serwis")} className="button-primary">Umów serwis ekspresu<ArrowRight size={17}/></Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-5 flex items-center gap-3 text-xs tracking-widest text-white/50"><ArrowDown size={14}/><span>4SWISS / 2026</span></div>
      </div>
    </section>

    <section className="border-b hairline bg-surface">
      <div className="container-site py-20 md:py-28">
        <p className="eyebrow mb-5">4SWISS / DLACZEGO</p>
        <h2 className="display max-w-4xl text-5xl leading-none md:text-7xl">Dlaczego ekspresy 4SWISS?</h2>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">Bo są takie, jakby tego chcieli wszyscy kawosze.</p>
      </div>
    </section>

    <section className="container-site py-20 md:py-28">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-card p-8 md:p-10">
          <h3 className="display text-3xl md:text-4xl">Jacy są miłośnicy kawy?</h3>
          <p className="mt-5 text-base leading-8 text-muted">Każdy widzi. Ale łączy ich jedno: znają się na tym, co dobre. Dlatego ekspresy do kawy 4Swiss są po prostu dobre. Są uniwersalne, wielofunkcyjne, wyróżniają się minimalizmem, świetnym design’em i niezawodnością. To wszystko, czego potrzeba dobrym automatom do kawy. Pewnie dlatego doceniają je zarówno przedsiębiorcy, właściciele restauracji, pracownicy biur, rzemieślnicy, a nawet domowi kawosze.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Legendarna jakość wykonania", "Nasze ekspresy są po prostu dobre: solidne, praktyczne, niezawodne, oszczędne i pracowite."],
            ["Komplementarna oferta", "Oprócz ekspresów, zapewniamy szybki i fachowy serwis. Dostarczymy Ci też specjalnie skomponowaną kawę 4Swiss."],
            ["Rozbudowana sieć serwisowa", "Zazwyczaj nasze ekspresy się nie psują. Ale jeśli coś się wydarzy, nie zostawimy Cię bez pomocy. W całej Polsce."],
            ["Zespół rzetelnych ekspertów", "Jesteśmy pasjonatami i zawodowcami. O ekspresach wiemy (prawie) wszystko. Mamy doświadczenie i pasję."],
          ].map(([title, text]) => (
            <div key={title} className="glass-card p-6 md:p-7">
              <h3 className="display text-2xl leading-tight">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="o_nas" className="container-site py-20 md:py-28">
      <div className="mb-10 flex items-center justify-between gap-4">
        <p className="eyebrow">4SWISS / O NAS</p>
        <Link href="#kontakt" className="button-outline">Skontaktuj się<ArrowRight size={16}/></Link>
      </div>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="display text-5xl leading-none md:text-7xl">Jesteśmy specjalistami od parzenia kawy</h2>
          <p className="mt-6 text-lg font-medium uppercase tracking-[.12em] text-[#d9212e]">Pasja, praca i hobby</p>
          <p className="mt-8 max-w-3xl text-base leading-8 text-muted">Gdy spotkają się serce z rozumem czyli miłość do kawy z wiedzą techniczną i technologią to efekt może być tylko jeden – najlepszy z możliwych! Taki jest właśnie jest 4 SWISS Trade Polska i tacy są ludzie, którzy tworzą tę firmę.</p>
        </div>
        <div className="glass-card p-8 md:p-10">
          <p className="text-base leading-8 text-muted">Działamy w branży od kilkunastu lat. Doświadczanie zdobywaliśmy w firmach gastronomicznych specjalizujących się zarówno w technice kulinarnej, jak i w branży dystrybucyjnej.</p>
          <p className="mt-6 text-base leading-8 text-muted">Ale prawdziwa (i odwzajemniona) miłość do kawy rozwinęła się podczas pracy w firmach sprowadzających najlepsze ziarna do Polski. To wtedy zrodziła się fascynacja smakiem, zauroczenie zapachem. Kawa przestała być dla nas tylko sposobem na biznes. Stała się treścią życia.</p>
        </div>
      </div>
    </section>

    <section id="kontakt" className="border-t hairline bg-surface">
      <div className="container-site grid gap-10 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="eyebrow mb-5">4SWISS / KONTAKT</p>
          <h2 className="display text-5xl leading-none md:text-6xl">Kontakt</h2>
          <h3 className="mt-8 text-3xl font-black tracking-[.12em] text-[#d9212e]">SWISS TRADE</h3>
          <div className="mt-8 space-y-5 text-base leading-7 text-muted">
            <p><strong className="font-semibold text-foreground">BIURO</strong><br/>ul. Świdnicka 40<br/>58-200 Dzierżoniów<br/>godziny otwarcia 9:00 - 17:00</p>
            <p>Zadzwoń lub napisz:<br/><a href="tel:+48693810166" className="text-foreground">(+48) 693 810 166</a><br/><a href="tel:+48693810244" className="text-foreground">(+48) 693 810 244</a><br/><a href="mailto:serwis@cafixo.pl" className="text-foreground">serwis@cafixo.pl</a></p>
          </div>
        </div>
        <div className="glass-card flex items-center justify-center p-8 md:p-12">
          <div className="max-w-md text-center">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d9212e]">Cafixo / 4Swiss</p>
            <p className="mt-6 text-2xl font-semibold text-foreground">Skontaktuj się z nami, aby uzyskać poradę lub zgłosić serwis.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="tel:+48693810166" className="button-primary">Zadzwoń</a>
              <Link href={localizedPath(locale, "kontakt")} className="button-outline">Napisz</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>;
}
