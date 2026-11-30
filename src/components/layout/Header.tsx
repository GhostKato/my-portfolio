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
    { href: "/#projects", label: t.nav.projects },
    { href: "/#skills", label: t.nav.skills },
    { href: "/#contact", label: t.nav.contact },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#F0F0F0]/80 dark:bg-[#1E2023]/80 border-b border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-2xl sm:text-3xl tracking-wider uppercase text-[#292929] dark:text-[#F0F0F0]"
          >
            {PERSONAL_INFO.logo.first}
            <span className="text-[#00B068] dark:text-[#14C57C]">
              {PERSONAL_INFO.logo.second}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-normal tracking-wide hover:text-[#00B068] dark:hover:text-[#14C57C] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenCommand}
              type="button"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs bg-[#E4E5E6] dark:bg-[#2A2D32] text-[#292929]/70 dark:text-[#F0F0F0]/70 hover:border-[#00B068] border border-transparent transition-all"
            >
              <Search className="w-3.5 h-3.5 text-[#00B068]" />
              <span>{t.nav.cmdHint}</span>
            </button>

            <button
              onClick={() => setLocale(locale === "en" ? "ua" : "en")}
              type="button"
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium uppercase bg-[#E4E5E6] dark:bg-[#2A2D32] hover:text-[#00B068] transition-colors"
            >
              {locale === "en" ? "UA" : "EN"}
            </button>

            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
                type="button"
                className="p-2 rounded-lg bg-[#E4E5E6] dark:bg-[#2A2D32] hover:text-[#00B068] transition-colors"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-[#14C57C]" />
                ) : (
                  <Moon className="w-4 h-4 text-[#00B068]" />
                )}
              </button>
            )}

            <Link
              href="/#contact"
              className="hidden md:inline-flex items-center px-5 py-2.5 rounded-lg bg-[#00B068] hover:bg-[#009156] text-white text-xs font-medium uppercase tracking-wider transition-colors"
            >
              {t.nav.order}
            </Link>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              type="button"
              className="lg:hidden p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5"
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
