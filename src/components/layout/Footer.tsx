"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { PERSONAL_INFO } from "@/data/profile";

const emptySubscribe = () => () => {};
const START_YEAR = 2023;

export function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );

  const yearLabel =
    currentYear > START_YEAR ? `${START_YEAR}–${currentYear}` : `${START_YEAR}`;

  return (
    <footer className="border-t border-black/10 dark:border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-center justify-between gap-y-6 gap-x-6">
        <Link
          href="/"
          className="font-display text-2xl tracking-wider uppercase text-ink-light dark:text-ink-dark shrink-0"
        >
          {PERSONAL_INFO.logo.first}
          <span className="text-accent dark:text-accent-bright">
            {PERSONAL_INFO.logo.second}
          </span>
        </Link>

        <div className="flex flex-wrap justify-center gap-6 text-sm opacity-80 shrink-0">
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent transition-colors"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.socials.telegram}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent transition-colors"
          >
            Telegram
          </a>
        </div>

        <div className="w-full lg:w-auto flex justify-center shrink-0">
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl border border-transparent hover:border-accent active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
          >
            <Image
              src="/img/logo_dev_2d_transp_light.png"
              alt="GhostKato"
              width={26}
              height={26}
              className="block dark:hidden w-[26px] h-[26px] object-contain group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.85)] transition-all duration-200"
            />
            <Image
              src="/img/logo_dev_2d_transp_dark.png"
              alt="GhostKato"
              width={26}
              height={26}
              className="hidden dark:block w-[26px] h-[26px] object-contain group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.85)] transition-all duration-200"
            />
            <span className="text-sm text-ink-light/70 dark:text-ink-dark/70 group-hover:text-ink-light dark:group-hover:text-ink-dark transition-colors">
              Developed by{" "}
              <strong className="font-semibold text-ink-light dark:text-ink-dark">
                GhostKato
              </strong>{" "}
              &copy; {yearLabel}
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
