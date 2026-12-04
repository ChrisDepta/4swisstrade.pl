"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/lib/locales";
import { localizedPath } from "@/lib/routing";
import { ThemeToggle } from "@/components/theme-toggle";
import { AccessibilityTools, defaultAccessibilityLabels } from "@/components/accessibility-tools/accessibility-tools";
import type { AccessibilityLabels } from "@/components/accessibility-tools/accessibility-tools";

const languageNames: Record<Locale, string> = { pl: "PL", uk: "UA", ru: "RU", en: "EN", de: "DE" };

export function SiteShell({ locale, dictionary, children }: { locale: Locale; dictionary: Dictionary; children: React.ReactNode }) {
  const [logo, setLogo] = useState("/images/logoBlack.png");
  const [languageOpen, setLanguageOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateLogo = () => {
      const isDark = document.documentElement.classList.contains("dark");
      setLogo(isDark ? "/images/logoWhite.png" : "/images/logoBlack.png");
    };

    updateLogo();

    const observer = new MutationObserver(() => updateLogo());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (mobileMenuOpen) menuButtonRef.current?.focus();
        setMobileMenuOpen(false);
        setLanguageOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const closeMenus = () => {
      setLanguageOpen(false);
      setMobileMenuOpen(false);
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target || !target.closest("[data-nav-menu='true']")) {
        closeMenus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const links = [
    ["services", "serwis"], ["machines", "ekspresy"], ["coffee", "kawa"], ["about", "o-nas"], ["contact", "kontakt"],
  ] as const;
  const accessibilityLabels: Partial<AccessibilityLabels> = {};
  for (const key of Object.keys(defaultAccessibilityLabels) as (keyof AccessibilityLabels)[]) {
    const translated = dictionary[`accessibility.${key}`];
    if (translated) accessibilityLabels[key] = translated;
  }
  return (
    <AccessibilityTools storageKey="4swiss-accessibility" legacyStoragePrefix="4swiss" brand={dictionary["brand"] ?? "4SWISS TRADE"} labels={accessibilityLabels}>
      <header className="sticky top-0 z-50 border-b hairline bg-(--paper)/95 backdrop-blur-xl">
        <div className="container-site flex h-20 items-center justify-between gap-5">
          <Link href={localizedPath(locale)} className="focus-ring flex items-center gap-3" aria-label={dictionary["nav.home"]}>
            <Image src={logo} alt="4Swiss Trade" width={160} height={80} className="object-contain"/>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex" aria-label={dictionary["nav.menu"] ?? "Menu"}>
            {links.map(([key, path]) => <Link key={key} href={localizedPath(locale, path)} className="focus-ring transition-colors hover:text-[#d9212e]">{dictionary[`nav.${key}`]}</Link>)}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <a href="https://cafixo.pl/services" className="focus-ring service-link">{dictionary["nav.orderService"]}<ArrowUpRight size={15}/></a>
            <a href="https://www.ncoffee.pl" className="focus-ring shop-link">{dictionary["nav.shop"]}<ArrowUpRight size={15}/></a>
            <div className="relative" data-nav-menu="true">
              <button type="button" aria-expanded={languageOpen} aria-label={dictionary["nav.language"] ?? "Select language"} onClick={(event) => { event.stopPropagation(); setLanguageOpen((open) => !open); }} className="focus-ring grid h-10 cursor-pointer place-items-center border hairline px-3 text-xs font-bold">{languageNames[locale]}</button>
              {languageOpen && <div className="absolute right-0 mt-2 grid min-w-28 border hairline bg-surface p-2 shadow-xl" data-nav-menu="true">
                {(Object.keys(languageNames) as Locale[]).map((item) => <Link key={item} href={localizedPath(item)} onClick={(event) => { event.stopPropagation(); setLanguageOpen(false); }} className="px-3 py-2 text-xs hover:bg-black/5 dark:hover:bg-white/5">{languageNames[item]}</Link>)}
              </div>}
            </div>
            <ThemeToggle darkLabel={dictionary["theme.dark"]} lightLabel={dictionary["theme.light"]}/>
          </div>
          <div className="relative lg:hidden" data-nav-menu="true">
            <button ref={menuButtonRef} type="button" aria-expanded={mobileMenuOpen} aria-controls={menuId} aria-label={mobileMenuOpen ? dictionary["nav.closeMenu"] : dictionary["nav.openMenu"]} onClick={() => { setMobileMenuOpen((open) => !open); setLanguageOpen(false); }} className="focus-ring mobile-menu-trigger">
              {mobileMenuOpen ? <X size={20} aria-hidden="true"/> : <Menu size={20} aria-hidden="true"/>}
            </button>
            <nav id={menuId} aria-label={dictionary["nav.menu"]} aria-hidden={!mobileMenuOpen} inert={!mobileMenuOpen} className={`mobile-menu${mobileMenuOpen ? " is-open" : ""}`}>
              <div className="mobile-menu-actions">
                <a href="https://cafixo.pl/services" className="focus-ring service-link">{dictionary["nav.orderService"]}<ArrowUpRight size={15}/></a>
                <a href="https://www.ncoffee.pl" className="focus-ring shop-link">{dictionary["nav.shop"]}<ArrowUpRight size={15}/></a>
              </div>
              <div className="mobile-menu-links">
                {links.map(([key, path]) => <Link key={key} href={localizedPath(locale, path)} onClick={() => setMobileMenuOpen(false)} className="focus-ring mobile-menu-link">{dictionary[`nav.${key}`]}<ArrowUpRight size={16} aria-hidden="true"/></Link>)}
              </div>
              <div className="mobile-menu-settings">
                <div className="mobile-language">
                  <button type="button" aria-expanded={languageOpen} aria-label={dictionary["nav.language"]} onClick={() => setLanguageOpen((open) => !open)} className="focus-ring mobile-language-button">{dictionary["nav.language"]} <span>{languageNames[locale]}</span></button>
                  {languageOpen && <div className="mobile-language-options">
                    {(Object.keys(languageNames) as Locale[]).map((item) => <Link key={item} href={localizedPath(item)} onClick={() => { setLanguageOpen(false); setMobileMenuOpen(false); }} className="focus-ring" aria-current={item === locale ? "true" : undefined}>{languageNames[item]}</Link>)}
                  </div>}
                </div>
                <ThemeToggle darkLabel={dictionary["theme.dark"]} lightLabel={dictionary["theme.light"]}/>
              </div>
            </nav>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t hairline bg-[#101010] text-white">
        <div className="container-site grid gap-10 py-16 md:grid-cols-[1.6fr_1fr_1fr]">
          <div><div className="mb-5 text-xl font-black tracking-widest">{dictionary["brand"]}</div><p className="max-w-sm text-sm leading-7 text-white/55">{dictionary["footer.text"]}</p></div>
          <div className="grid gap-2 text-sm">{links.map(([key,path]) => <Link key={key} href={localizedPath(locale, path)} className="text-white/65 hover:text-white">{dictionary[`nav.${key}`]}</Link>)}</div>
          <div className="text-sm leading-7 text-white/65"><p>{dictionary["footer.address.line1"]}</p><p>{dictionary["footer.address.line2"]}</p><a href={`tel:${dictionary["contact.phone.value"]}`} className="mt-3 block text-white">{dictionary["contact.phone.value"]}</a><a href={`mailto:${dictionary["contact.email.value"]}`}>{dictionary["contact.email.value"]}</a></div>
        </div>
        <div className="border-t border-white/10"><div className="container-site py-5 text-xs text-white/35">{dictionary["footer.copyright"] ?? "© 2026 4 SWISS TRADE. All rights reserved."}</div></div>
      </footer>
    </AccessibilityTools>
  );
}
