"use client";

import React from "react";
import Link from "next/link";
import { X, Search } from "lucide-react";
import { PERSONAL_INFO } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: { href: string; label: string }[];
  onOpenCommand: () => void;
}

export function MobileMenu({
  isOpen,
  onClose,
  navItems,
  onOpenCommand,
}: MobileMenuProps) {
  const { t } = useLocale();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F0F0F0] dark:bg-[#1E2023] p-6 lg:hidden">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          onClick={onClose}
          className="font-display text-2xl tracking-wider uppercase text-[#292929] dark:text-[#F0F0F0]"
        >
          {PERSONAL_INFO.logo.first}
          <span className="text-[#00B068] dark:text-[#14C57C]">
            {PERSONAL_INFO.logo.second}
          </span>
        </Link>
        <button onClick={onClose} aria-label="Close menu" className="p-2">
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex flex-col items-center gap-6 my-auto">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="text-xl font-normal hover:text-[#00B068] transition-colors"
          >
            {item.label}
          </Link>
        ))}

        <button
          onClick={() => {
            onClose();
            onOpenCommand();
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E4E5E6] dark:bg-[#2A2D32] text-sm"
        >
          <Search className="w-4 h-4 text-[#00B068]" />
          <span>{t.nav.cmdHint}</span>
        </button>

        <Link
          href="/#contact"
          onClick={onClose}
          className="w-full max-w-xs text-center py-3 rounded-lg bg-[#00B068] hover:bg-[#009156] text-white font-medium uppercase tracking-wider"
        >
          {t.nav.order}
        </Link>
      </nav>

      <div className="flex justify-center gap-6 text-sm text-[#292929]/70 dark:text-[#F0F0F0]/70 border-t border-black/10 dark:border-white/10 pt-6">
        <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a
          href={PERSONAL_INFO.socials.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a
          href={PERSONAL_INFO.socials.telegram}
          target="_blank"
          rel="noreferrer"
        >
          Telegram
        </a>
      </div>
    </div>
  );
}
