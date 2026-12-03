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

const coffees: CoffeeProduct[] = [
  {
    name: "Black Intensive",
    subtitle: "Aromatyczna i intensywna",
    body: "Kompozycja połączenia trzech rodzajów ziaren: Indie, Etiopia i Columbia, pozwoliła nam stworzyć kawę o niepowtarzalnym aromacie. Cechują ją intensywny smak przy zachowaniu niskiej kwasowości i goryczy.",
    ratings: [["Kwasowość", 2], ["Intensywność", 4], ["Stopień palenia", 3], ["Moc aromatu", 4]],
    images: [
      { src: "/images/BlackIntensive250g.png", label: "250 g" },
      { src: "/images/BlackIntensive1000g.png", label: "1 kg" },
    ],
    note: "Przeznaczona do ekspresów ciśnieniowych.",
  },
  {
    name: "White Sensitive",
    subtitle: "Delikatna i zrównoważona",
    body: "Idealnie skomponowana mieszanka. Połączenie wyselekcjonowanych ziaren: Brazylia, Columbia, Indie pozwala uzyskać wspaniały efekt końcowy. Delikatna, zrównoważona o wspaniałym zapachu owocowo-kwiatowym.",
    ratings: [["Kwasowość", 2], ["Intensywność", 3], ["Stopień palenia", 2], ["Moc aromatu", 3]],
    images: [
      { src: "/images/WhiteSensitive250g.png", label: "250 g" },
      { src: "/images/WhiteSensitive1000g.png", label: "1 kg" },
    ],
    note: "Przeznaczona do ekspresów ciśnieniowych.",
  },
  {
    name: "Vular Intensive",
    subtitle: "Intensywna i wyrazista",
    body: "Intensywna kawa o wyrazistym smaku i bogatym aromacie. Charakteryzuje się niską kwasowością, a ze względu na odpowiedni proces palenia wyczuwalny jest jedynie delikatny posmak goryczy.",
    ratings: [["Kwasowość", 1], ["Intensywność", 5], ["Stopień palenia", 3], ["Moc", 5]],
    images: [
      { src: "/images/VularIntensive250g.png", label: "250 g" },
      { src: "/images/VularIntensive1000g.png", label: "1 kg" },
    ],
    note: "Zalecana do ekspresów ciśnieniowych.",
  },
];

export default async function InnerPage({ params }: { params: Promise<{ locale: string; slug: string[] }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || slug.length !== 1 || !pageSlugs.some((page) => page === slug[0])) notFound();
  const d = await getDictionary(locale);
  const page = slug[0];

  if (page === "serwis") return <>
    <PageHero kicker="CAFIXO / 4SWISS" title="Serwis ekspresów 4SWISS" text="Jako autoryzowany serwis marki 4SWISS naprawiamy wyłącznie na oryginalnych podzespołach. Serwis obejmuje urządzenia pogwarancyjne maszyn z serii Roma A10, A12, A6 i A7."/>
    <section className="container-site py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Diagnoza usterki",
            price: "200 zł",
            kicker: "Serwis",
            description: "Diagnoza usterki to pierwszy krok do przywrócenia pełnej sprawności Twojego urządzenia.",
            bullets: [
              "Kompleksowa diagnoza wszystkich podzespołów",
              "Szczegółowy raport stanu urządzenia",
              "Odesłanie sprzętu na wskazany adres (dodatkowo płatne 20 zł)",
            ],
            href: "https://cafixo.pl/services/diagnostyka",
          },
          {
            title: "Serwis pogwarancyjny",
            price: "Cena naprawy + koszt części zamiennych",
            kicker: "Naprawa",
            description: "Poniżej znajdziesz szczegóły dotyczące usługi naprawy pogwarancyjnej ekspresu do kawy.",
            bullets: [
              "Diagnoza usterki + telefon z informacją",
              "Szczegółowa wycena ewentualnych kosztów naprawy",
              "Profesjonalna naprawa wszystkich usterek",
              "Głębokie czyszczenie",
              "Wysyłka naprawionego sprzętu na wskazany adres",
              "Zestaw do samodzielnego czyszczenia ekspresu GRATIS!",
            ],
            href: "https://cafixo.pl/services/naprawa-gwarancyjna",
          },
          {
            title: "Czyszczenie i konserwacja",
            price: "Od 350 zł",
            kicker: "Konserwacja",
            description: "Regularne czyszczenie i konserwacja utrzymują ekspres w idealnym stanie i wydłużają jego żywotność.",
            bullets: [
              "Głębokie czyszczenie systemu parowego",
              "Usunięcie kamienia i osadów",
              "Kontrola stanu urządzenia i parametrów",
              "Zestaw do codziennej pielęgnacji GRATIS",
            ],
            href: "https://cafixo.pl/services/czyszczenie",
          },
        ].map((service) => (
          <article key={service.title} className="flex flex-col overflow-hidden rounded-3xl border border-(--line) bg-(--surface) transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(16,16,16,0.08)]">
            <div className="relative flex aspect-4/3 items-center justify-center p-6">
              <div className="relative h-full w-full overflow-hidden rounded-[1.25rem] border border-black/5 ">
                <div className="absolute inset-4 rounded-2xl " />
                <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#d9212e] text-white shadow-[0_18px_30px_rgba(217,33,46,0.25)]">
                  {service.kicker === "Serwis" ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8"><path d="M14.7 6.3l3 3M7 17l-2.3 2.3a1 1 0 0 1-1.4-1.4L5.6 15.7M4 13.4l7.7-7.8a2 2 0 0 1 2.8 0l2.1 2.1a2 2 0 0 1 0 2.8L9 16.3" strokeLinecap="round" strokeLinejoin="round"/><path d="M6 18h12" strokeLinecap="round"/></svg> : service.kicker === "Naprawa" ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8"><path d="M7 7h10v10H7z" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 3v4m4-4v4M6 11h12" strokeLinecap="round"/><path d="M9 15h6" strokeLinecap="round"/></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-8 w-8"><path d="M12 2v6m0 8v6M4.93 4.93l4.24 4.24m6.6 6.6 4.24 4.24M2 12h6m8 0h6M4.93 19.07l4.24-4.24m6.6-6.6 4.24-4.24" strokeLinecap="round"/></svg>}
                </div>
                <div className="absolute bottom-4 left-4 rounded-full  px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.18em] text-(--ink)">{service.kicker}</div>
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
              <a href={service.href} target="_blank" rel="noreferrer" className="button-primary mt-7 w-full justify-center">Wybierz usługę<ArrowUpRight size={17}/></a>
            </div>
          </article>
        ))}
      </div>
      <p className="mb-12 mt-8 text-sm text-muted">Kupisz ekspres, kawę lub środki czystości? <a href="https://ncoffee.pl/" target="_blank" rel="noreferrer" className="font-bold text-[#d9212e] underline underline-offset-4">Przejdź do ncoffee.pl</a></p>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-card p-8 md:p-10">
          <p className="eyebrow">4SWISS / SERWIS</p>
          <p className="mt-5 text-base leading-8 text-muted">W celu usprawnienia oraz uniknięcia niepotrzebnych kosztów zalecamy wypełnienie formularza zgłoszeniowego.</p>
          <div className="mt-8 space-y-4 text-base leading-7 text-muted">
            <p>Serwis pracuje od poniedziałku do piątku w godzinach 9:00-17:00.</p>
            <p>zgłoszenia prosimy kierować na:<br/><a href="tel:+48693810166" className="text-foreground">nr tel. (+48) 693 810 166</a>, <a href="tel:+48693810244" className="text-foreground">(+48) 693 810 244</a><br/><a href="mailto:serwis@cafixo.pl" className="text-foreground">e-mail: serwis@cafixo.pl</a></p>
          </div>
          <a href="http://www.4swisstrade.pl/wp-content/uploads/2022/05/regulamin-serwisu.pdf" className="button-primary mt-8" target="_blank" rel="noreferrer">REGULAMIN SERWISU<ArrowUpRight size={17}/></a>
        </div>
        <div className="glass-card p-8 md:p-10">
          <p className="eyebrow">CENNIK I FORMA ZGŁOSZENIA</p>
          <h2 className="display mt-4 text-3xl md:text-4xl">Cennik usług serwisowych</h2>
          <p className="mt-5 text-base leading-8 text-muted">Dla wygodnych klientów przygotowaliśmy szybki wybór usługi, który prowadzi bezpośrednio do odpowiedniej ścieżki serwisowej.</p>
        </div>
      </div>
      <section id="kontakt" className="mt-20 border-t hairline pt-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow">4SWISS / KONTAKT</p>
            <h2 className="display mt-3 text-4xl md:text-5xl">Kontakt</h2>
            <p className="mt-6 text-base leading-8 text-muted">SWISS TRADE<br/>ul. Świdnicka 40<br/>58-200 Dzierżoniów<br/>godziny otwarcia 9:00 - 17:00</p>
          </div>
          <div className="space-y-4 text-base leading-7 text-muted">
            <p>Zadzwoń lub napisz:<br/><a href="tel:+48693810166" className="text-foreground">(+48) 693 810 166</a><br/><a href="tel:+48693810244" className="text-foreground">(+48) 693 810 244</a><br/><a href="mailto:serwis@cafixo.pl" className="text-foreground">serwis@cafixo.pl</a></p>
            <Link href={localizedPath(locale, "kontakt")} className="button-outline">Przejdź do formularza</Link>
          </div>
        </div>
      </section>
    </section>
  </>;

  if (page === "ekspresy") return <>
    <PageHero kicker="4SWISS / EKSPRESY" title="Dlaczego ekspresy 4SWISS?" text="Niezawodność, precyzja i nienaganny wygląd. Można? Można."/>
    <section className="container-site py-20 md:py-28">
      <div className="mb-12 grid gap-4 md:grid-cols-2">
        <a href="https://ncoffee.pl/" target="_blank" rel="noreferrer" className="cta-card flex items-center justify-between gap-3 px-6 py-5 text-sm font-bold">
          <span>Kup ekspres 4Swiss na ncoffee.pl</span>
          <ArrowUpRight size={16}/>
        </a>
        <a href="https://cafixo.pl/services" target="_blank" rel="noreferrer" className="cta-card flex items-center justify-between gap-3 px-6 py-5 text-sm font-bold">
          <span>Umów serwis ekspresu</span>
          <ArrowUpRight size={16}/>
        </a>
      </div>
      <div className="glass-card p-8 md:p-10">
        <p className="text-base leading-8 text-muted">Ekspresy automatyczne 4Swiss Roma A10 to urządzenia, które łączą w sobie dwie cechy będące synonimem nowoczesności – minimalistyczny design i bogato wyposażone wnętrze. Intuicyjna obsługa, kompaktowe wymiary i doskonałe parametry techniczne tworzą całość, która świetnie sprawdzi się w biurze, gabinecie spa, w małej gastronomii, czy nawet w warsztacie ręcznie robionych zabawek z drewna.</p>
        <p className="mt-6 text-base leading-8 text-muted">Nasze inteligentne urządzenia, dzięki rozbudowanemu systemowi personalizacji, pozwolą Ci skomponować dokładnie taką kawę, jaką lubisz. Wystarczy jeden przycisk, aby otrzymać wyśmienite espresso, americanę, cappuccino i latte, a także idealnie spienione mleko i wrzątek do zaparzenia np. herbaty.</p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {[
          { name: "4Swiss Roma A10 PRO", subtitle: "Mała gastronomia", body: "4Swiss Roma A10 Pro znajduje zastosowanie wszędzie tam, gdzie liczy się wydajność i ergonomia pracy. Duże pojemniki na fusy i na wodę zapewniają wygodę oraz ciągłość pracy, natomiast stałe zasilanie w wodę i pojemnik mieszczący aż 750g kawy sprawiają, że barista bez problemu przygotuje 50 - 60 kaw dziennie. Zawodowiec.", cta: "https://ncoffee.pl/", img: "/images/ekspress_7.png" },
          { name: "4Swiss Roma A10 PRO Mini", subtitle: "Mała gastronomia, dom", body: "Seria PRO Mini to idealne rozwiązanie dla małej gastronomii, dla biura, czy nawet dla domu, w którym kawa pojawia się częściej niż gdzie indziej. Niewątpliwe zalety tego ekspresu to stałe zasilanie w wodę, duży, wygodny pojemnik na kawę i małe rozmiary. Skromny, niewielki, ale tytan pracy.", cta: "https://ncoffee.pl/", img: "/images/ekspress_8.png" },
          { name: "4Swiss Roma A10 Home", subtitle: "Dom", body: "Ten ekspres został zaprojektowany dla tych z Państwa, którzy pragną cieszyć się smakiem doskonałej kawy w domu. Prosta obsługa, niewielkie wymiary, oszczędne pojemniki na kawę i na fusy, to cechy, które sprawią, że 4Swiss Roma A10 Home świetnie sprawdzi się w każdej domowej kuchni. Niby mały, ale kawę robi jak doświadczony barista.", cta: "https://ncoffee.pl/", img: "/images/ekspress_9.png" },
        ].map((model) => (
          <article key={model.name} className="service-card overflow-hidden">
            <div className="relative aspect-4/3 bg-white">
              <Image src={model.img} alt={model.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-contain p-6"/>
            </div>
            <div className="p-7">
              <p className="font-mono text-xs uppercase tracking-[.2em] text-[#d9212e]">{model.subtitle}</p>
              <h2 className="display mt-4 text-3xl md:text-4xl">{model.name}</h2>
              <p className="mt-5 text-base leading-8 text-muted">{model.body}</p>
              <a href={model.cta} target="_blank" rel="noreferrer" className="button-primary mt-8">Przejdź do sklepu<ArrowUpRight size={17}/></a>
            </div>
          </article>
        ))}
      </div>
    </section>
    <section id="kontakt" className="border-t hairline bg-surface">
      <div className="container-site grid gap-8 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="eyebrow">4SWISS / KONTAKT</p>
          <h2 className="display mt-3 text-4xl md:text-5xl">Kontakt</h2>
          <p className="mt-6 text-base leading-8 text-muted">SWISS TRADE<br/>ul. Świdnicka 40<br/>58-200 Dzierżoniów<br/>godziny otwarcia 9:00 - 17:00</p>
        </div>
        <div className="space-y-4 text-base leading-7 text-muted">
          <p>Zadzwoń lub napisz:<br/><a href="tel:+48693810166" className="text-foreground">(+48) 693 810 166</a><br/><a href="tel:+48693810244" className="text-foreground">(+48) 693 810 244</a><br/><a href="mailto:serwis@cafixo.pl" className="text-foreground">serwis@cafixo.pl</a></p>
          <Link href={localizedPath(locale, "kontakt")} className="button-outline">Napisz</Link>
        </div>
      </div>
    </section>
  </>;

  if (page === "kawa") return <>
    <PageHero kicker="4SWISS / KAWA" title="Kawa, to nie tylko Arabica."/>
    <section className="container-site py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-3">
        {coffees.map((coffee) => <CoffeeCard key={coffee.name} coffee={coffee}/>)}
      </div>
    </section>
    <section id="kontakt" className="border-t hairline bg-surface">
      <div className="container-site grid gap-8 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="eyebrow">4SWISS / KONTAKT</p>
          <h2 className="display mt-3 text-4xl md:text-5xl">Kontakt</h2>
          <p className="mt-6 text-base leading-8 text-muted">SWISS TRADE<br/>ul. Świdnicka 40<br/>58-200 Dzierżoniów<br/>godziny otwarcia 9:00 - 17:00</p>
        </div>
        <div className="space-y-4 text-base leading-7 text-muted">
          <p>Zadzwoń lub napisz:<br/><a href="tel:+48693810166" className="text-foreground">(+48) 693 810 166</a><br/><a href="tel:+48693810244" className="text-foreground">(+48) 693 810 244</a><br/><a href="mailto:serwis@cafixo.pl" className="text-foreground">serwis@cafixo.pl</a></p>
          <Link href={localizedPath(locale, "kontakt")} className="button-outline">Napisz</Link>
        </div>
      </div>
    </section>
  </>;

  if (page === "kontakt") return <><PageHero kicker={d["contact.kicker"]} title={d["contact.title"]}/><section id="kontakt" className="container-site py-20 md:py-28"><div className="mb-14 max-w-xl"><h2 className="display text-4xl">4 SWISS TRADE</h2><div className="mt-8 space-y-6 text-sm leading-7 text-muted"><p className="flex gap-3"><MapPin size={18} className="mt-1 shrink-0 text-[#d9212e]"/>ul. Świdnicka 40<br/>58-200 Dzierżoniów</p><p className="flex gap-3"><Phone size={18} className="mt-1 shrink-0 text-[#d9212e]"/><a href="tel:+48693810166">+48 693 810 166</a></p><p>serwis@cafixo.pl<br/>Pn–Pt / 9:00–17:00</p></div></div><ContactFunnel /></section></>;
  if (page === "o-nas") return <><PageHero kicker={d["about.kicker"]} title={d["about.title"]} text={d["about.text"]}/><section className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-2"><Image src="/images/kawa_3.png" alt="4Swiss coffee" width={439} height={592} className="mx-auto h-140 w-auto object-contain"/><div className="self-center"><p className="display text-4xl leading-tight">{d["section.complete.text"]}</p><div className="red-rule my-8"/><p className="max-w-xl leading-8 text-muted">{d["section.team.text"]}</p><Link href={localizedPath(locale, "serwis")} className="button-primary mt-8">{d["home.secondary"]}<ArrowUpRight size={17}/></Link></div></section></>;
  return <><PageHero kicker="CAFIXO / 4SWISS" title="Serwis centralny 4Swiss" text="Jesteśmy centralnym serwisem ekspresów marki 4Swiss, posiadamy pełną bazę części oraz przeszkolonych techników, którzy wyspecjalizowali się w naprawie naszych maszyn z serii Roma A10, A12, V8, A6 i A7."/>  <section className="container-site py-20 md:py-28">
    <div className="mb-8 grid gap-3 md:grid-cols-3">
      <a href="https://cafixo.pl/services/naprawa-gwarancyjna" target="_blank" rel="noreferrer"       className="cta-card">
        <span>Zgłoś naprawę</span>
        <ArrowUpRight size={16} className="text-[#d9212e]"/>
      </a>
      <a href="https://cafixo.pl/services/diagnostyka" target="_blank" rel="noreferrer"       className="cta-card">
        <span>Zamów diagnostykę</span>
        <ArrowUpRight size={16} className="text-[#d9212e]"/>
      </a>
      <a href="https://cafixo.pl/services/czyszczenie" target="_blank" rel="noreferrer"       className="cta-card">
        <span>Zamów czyszczenie</span>
        <ArrowUpRight size={16} className="text-[#d9212e]"/>
      </a>
    </div>
    <p className="mb-8 text-sm text-muted">Chcesz kupić ekspres lub środki czystości? <a href="https://ncoffee.pl/" target="_blank" rel="noreferrer" className="text-[#d9212e] underline underline-offset-4">Przejdź do ncoffee.pl</a></p>
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="glass-card p-8 md:p-10"><p className="eyebrow">4SWISS / CENTRALNY SERWIS</p><p className="mt-6 text-base leading-8 text-muted">Serwis pracuje od poniedziałku do piątku w godzinach 9:00-17:00.<br/>Zgłoszenia tel. 693 810 166.</p><p className="mt-6 text-base leading-8 text-muted">Nasze usługi obejmują wszystkie naprawy gwarancyjne jak i po gwarancyjne ekspresów 4Swiss.</p></div>
      <div className="glass-card p-8 md:p-10"><p className="eyebrow">CENNIK USŁUG SERWISOWYCH</p><ul className="mt-6 space-y-4 text-base leading-7 text-muted"><li><strong className="text-foreground">Diagnostyka serwisowa / kosztorys:</strong> 200 zł<br/><span className="text-sm">(koszt odliczany od usługi serwisowej)</span></li><li><strong className="text-foreground">Czyszczenie i konserwacja:</strong> 350 zł<br/><span className="text-sm">(dodatkowo zestaw do czyszczenia gratis)</span></li></ul></div>
    </div>
  </section>
  </>;}

function PageHero({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return <section className="relative overflow-hidden border-b hairline"><div className="grain absolute inset-0 opacity-50"/><div className="container-site relative py-24 md:py-32"><p className="eyebrow mb-6">{kicker}</p><h1 className="display max-w-5xl text-5xl leading-[.98] md:text-8xl">{title}</h1>{text && <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">{text}</p>}<div className="red-rule mt-12 max-w-md"/></div></section>;
}
