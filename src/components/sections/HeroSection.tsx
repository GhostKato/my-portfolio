"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, FileDown, Send } from "lucide-react";
import { PERSONAL_INFO } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { RunningSkills } from "@/components/ui/RunningSkills";
import { ProjectsWall } from "@/components/ui/ProjectsWall";

export function HeroSection() {
  const { locale, t } = useLocale();

  const mainBtnWidth = "w-[215px] justify-center whitespace-nowrap";

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-tech-grid min-h-[calc(100svh-4.5rem)] flex flex-col justify-between pt-8 sm:pt-12"
    >
      <ProjectsWall />

      <div className="relative z-10 my-auto w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-xs sm:text-sm text-accent dark:text-accent-bright mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-accent-bright animate-pulse" />
          {t.hero.badge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase leading-[1.08] tracking-wide mb-6"
        >
          <span className="block text-ink-light dark:text-ink-dark">
            {t.hero.greeting}
          </span>
          <span className="text-accent dark:text-accent-bright">
            {t.hero.title}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-ink-light/80 dark:text-ink-dark/80 mb-8"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center min-[680px]:justify-start gap-3 sm:gap-4 mb-8 lg:mb-10"
        >
          <a
            href={PERSONAL_INFO.cvFiles.fullstack[locale]}
            download
            className={`order-1 inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface-light dark:bg-surface-dark hover:border-accent border border-transparent font-medium uppercase text-xs sm:text-sm tracking-wider transition-all ${mainBtnWidth}`}
          >
            <FileDown className="w-4 h-4 text-accent shrink-0" />
            <span>{t.hero.ctaFullstack}</span>
          </a>

          <a
            href={PERSONAL_INFO.cvFiles.frontend[locale]}
            download
            className={`order-1 inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface-light dark:bg-surface-dark hover:border-accent border border-transparent font-medium uppercase text-xs sm:text-sm tracking-wider transition-all ${mainBtnWidth}`}
          >
            <FileDown className="w-4 h-4 text-accent shrink-0" />
            <span>{t.hero.ctaFrontend}</span>
          </a>

          <div className="order-3 lg:order-2 basis-full lg:basis-auto mt-4 lg:mt-0 flex justify-center min-[680px]:justify-start">
            <Link
              href="#projects"
              className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-medium uppercase text-xs sm:text-sm tracking-wider transition-colors ${mainBtnWidth}`}
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>

          <div className="order-2 lg:order-3 basis-full min-[680px]:basis-auto flex items-center justify-center gap-2 min-[680px]:ml-auto">
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-3 rounded-xl bg-surface-light dark:bg-surface-dark hover:text-accent transition-colors"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-3 rounded-xl bg-surface-light dark:bg-surface-dark hover:text-accent transition-colors"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.socials.telegram}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="p-3 rounded-xl bg-surface-light dark:bg-surface-dark hover:text-accent transition-colors"
            >
              <Send className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {t.hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-2xl bg-surface-light/70 dark:bg-surface-dark/70 border border-black/5 dark:border-white/5"
            >
              <div className="font-display text-3xl sm:text-4xl text-accent dark:text-accent-bright mb-1">
                {stat.value}
              </div>
              <div className="text-sm opacity-75">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <RunningSkills />
    </section>
  );
}
