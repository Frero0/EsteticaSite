"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { siteInfo } from "@/data/site";

const navigation = [
  { href: "#servizi", label: "Servizi" },
  { href: "#prezzi", label: "Prezzi" },
  { href: "#recensioni", label: "Recensioni" },
  { href: "#chi-siamo", label: "Chi siamo" },
  { href: "#contatti", label: "Contatti" }
];

export function Header() {
  const [showTopBar, setShowTopBar] = useState(true);
  const [isCompact, setIsCompact] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowTopBar(y < 40);
      setIsCompact(y > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const panel = menuPanelRef.current;
    const focusables = panel?.querySelectorAll<HTMLElement>("a, button");
    focusables?.[0]?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-30 border-b border-transparent bg-white/80 backdrop-blur transition-all duration-300 ${
        isCompact ? "border-ink/10 shadow-soft" : ""
      }`}
    >
      <div
        className={`border-b border-ink/10 bg-[#f8ece4]/90 transition-all duration-300 ${
          showTopBar ? "pointer-events-auto opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <div className="container flex flex-wrap items-center justify-between gap-3 py-2 text-xs text-ink/70">
          <div className="flex flex_wrap items-center gap-4">
            <a href={`mailto:${siteInfo.email}`} className="hover:text-ink">
              {siteInfo.email}
            </a>
            <a href={`tel:${siteInfo.phone.replace(/\s+/g, "")}`} className="hover:text-ink">
              {siteInfo.phone}
            </a>
            <a href={`https://wa.me/${siteInfo.whatsapp}`} className="hidden sm:inline-flex hover:text-ink">
              WhatsApp
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-ink/60">Lun–Ven 09:00–18:00 · Sab 09:00–15:00</span>
            <div className="flex items-center gap-2">
              <a
                href="https://www.instagram.com/anita_santorsola_pinerolo/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink/10 p-1.5 text-ink/60 hover:text-ink"
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href="https://www.facebook.com/beautyenailspoint/?locale=it_IT"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink/10 p-1.5 text-ink/60 hover:text-ink"
                aria-label="Facebook"
              >
                FB
              </a>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`container flex items-center justify-between transition-all duration-300 ${
          isCompact ? "py-3" : "py-5"
        }`}
      >
        <Link href="/#top" className="flex items-center gap-3">
          <div
            className={`overflow-hidden rounded-full bg-nude-100 ring-1 ring-ink/10 transition-all duration-300 ${
              isCompact ? "h-10 w-10" : "h-12 w-12"
            }`}
          >
            <Image
              src="/logo.jpg"
              alt="Estetica Anita Santorsola"
              width={isCompact ? 40 : 48}
              height={isCompact ? 40 : 48}
              className="object-cover"
            />
          </div>
          <div>
            <p className={`font-display text-ink ${isCompact ? "text-lg" : "text-xl"} leading-tight`}>
              Estetica Anita Santorsola
            </p>
            <p className="text-xs text-ink/70">Pinerolo</p>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-ink/80">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/${siteInfo.whatsapp}`}
            className="hidden sm:inline-flex rounded-full border border-ink/15 px-3 py-2 text-xs font-semibold text-ink hover:border-ink/30"
          >
            WhatsApp
          </a>
          <a
            href="#prenota"
            className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white shadow-soft hover:bg-ink/90"
          >
            Prenota ora
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isMenuOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink/70 shadow-soft hover:border-ink/30 md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <>
          <button
            type="button"
            aria-label="Chiudi menu"
            className="fixed inset-0 z-40 bg-ink/50 backdrop-blur-sm md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="fixed left-0 right-0 top-[64px] z-50 px-4 md:hidden">
            <div
              id="mobile-menu"
              ref={menuPanelRef}
              role="dialog"
              aria-modal="true"
              className="rounded-3xl border border-ink/10 bg-white/90 p-4 shadow-card ring-1 ring-ink/5 backdrop-blur"
            >
              <nav className="flex flex-col gap-2 text-sm text-ink/80">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl px-3 py-2 hover:bg-nude-100"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
