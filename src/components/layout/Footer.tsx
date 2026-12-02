"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { PERSONAL_INFO } from "@/data/profile";

const emptySubscribe = () => () => {};

export function Footer() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );

  return (
    <footer className="border-t border-black/10 dark:border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <Link
          href="/"
          className="font-display text-2xl tracking-wider uppercase text-ink-light dark:text-ink-dark"
        >
          {PERSONAL_INFO.logo.first}
          <span className="text-accent dark:text-accent-bright">
            {PERSONAL_INFO.logo.second}
          </span>
        </Link>

        <div className="flex flex-wrap justify-center gap-6 text-sm opacity-80">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.socials.telegram}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent"
          >
            Telegram
          </a>
        </div>

        <p className="text-xs opacity-60">© {year} GhostKato</p>
      </div>
    </footer>
  );
}
