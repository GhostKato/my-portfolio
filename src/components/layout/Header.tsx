"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon, Search, Menu } from "lucide-react";
import { useLocale } from "@/components/providers/Providers";
import { PERSONAL_INFO } from "@/data/profile";
import { MobileMenu } from "./MobileMenu";

interface HeaderProps {
  onOpenCommand: () => void;
}

const emptySubscribe = () => () => {};

export function Header({ onOpenCommand }: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const { locale, setLocale, t } = useLocale();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/#about", label: t.nav.about },
    { href: "/#skills", label: t.nav.skills },
    { href: "/#projects", label: t.nav.projects },
    { href: "/#experience", label: t.nav.experience },
    { href: "/#contact", label: t.nav.contact },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-bg-light/80 dark:bg-bg-dark/80 border-b border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-2xl sm:text-3xl tracking-wider uppercase text-ink-light dark:text-ink-dark shrink-0"
          >
            {PERSONAL_INFO.logo.first}
            <span className="text-accent dark:text-accent-bright">
              {PERSONAL_INFO.logo.second}
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-7">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-normal tracking-wide whitespace-nowrap hover:text-accent dark:hover:text-accent-bright transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Кнопка поиска — скрывается на < 768px (md), чтобы не упираться в логотип */}
            <button
              onClick={onOpenCommand}
              type="button"
              className="hidden md:inline-flex items-center justify-center gap-2 h-9 px-3 rounded-lg text-xs whitespace-nowrap shrink-0 bg-surface-light dark:bg-surface-dark text-ink-light/80 dark:text-ink-dark/80 hover:text-accent dark:hover:text-accent-bright transition-colors"
            >
              <Search className="w-4 h-4 shrink-0 text-accent dark:text-accent-bright" />
              <span>{t.nav.cmdHint}</span>
            </button>

            {/* Кнопка языка — единая высота h-9 и квадратная форма w-9 */}
            <button
              onClick={() => setLocale(locale === "en" ? "ua" : "en")}
              type="button"
              className="inline-flex items-center justify-center h-9 w-9 shrink-0 rounded-lg text-xs font-medium uppercase bg-surface-light dark:bg-surface-dark hover:text-accent dark:hover:text-accent-bright transition-colors"
            >
              {locale === "en" ? "UA" : "EN"}
            </button>

            {/* Кнопка смены темы — единая высота h-9 и квадратная форма w-9 */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
                type="button"
                className="inline-flex items-center justify-center h-9 w-9 shrink-0 rounded-lg bg-surface-light dark:bg-surface-dark hover:text-accent dark:hover:text-accent-bright transition-colors"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-accent-bright" />
                ) : (
                  <Moon className="w-4 h-4 text-accent" />
                )}
              </button>
            )}

            <Link
              href="/#contact"
              className="hidden lg:inline-flex items-center justify-center h-9 px-5 shrink-0 rounded-lg bg-accent hover:bg-accent-hover text-white text-xs font-medium uppercase tracking-wider whitespace-nowrap transition-colors"
            >
              {t.nav.order}
            </Link>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              type="button"
              className="xl:hidden inline-flex items-center justify-center h-9 w-9 shrink-0 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={navItems}
        onOpenCommand={onOpenCommand}
      />
    </>
  );
}
