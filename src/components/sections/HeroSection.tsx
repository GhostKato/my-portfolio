"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, FileDown, Send } from "lucide-react";
import { PERSONAL_INFO, TECH_SKILLS } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

export function HeroSection() {
  const { locale, t } = useLocale();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-tech-grid pt-14 sm:pt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00B068]/10 border border-[#00B068]/30 text-xs sm:text-sm text-[#00B068] dark:text-[#14C57C] mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#14C57C] animate-pulse" />
          {t.hero.badge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase leading-[1.08] tracking-wide mb-6"
        >
          <span className="block text-[#292929] dark:text-[#F0F0F0]">
            {t.hero.greeting}
          </span>
          <span className="text-[#00B068] dark:text-[#14C57C]">
            {t.hero.title}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl text-base sm:text-lg font-light leading-relaxed text-[#292929]/80 dark:text-[#F0F0F0]/80 mb-8"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center gap-3 sm:gap-4 mb-12"
        >
          <Link
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00B068] hover:bg-[#009156] text-white font-medium uppercase text-xs sm:text-sm tracking-wider transition-colors"
          >
            {t.hero.ctaPrimary}
            <ArrowDownRight className="w-4 h-4" />
          </Link>

          <a
            href={PERSONAL_INFO.cvFiles.fullstack[locale]}
            download
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#E4E5E6] dark:bg-[#2A2D32] hover:border-[#00B068] border border-transparent font-medium uppercase text-xs sm:text-sm tracking-wider transition-all"
          >
            <FileDown className="w-4 h-4 text-[#00B068]" />
            {t.hero.ctaFullstack}
          </a>

          <a
            href={PERSONAL_INFO.cvFiles.frontend[locale]}
            download
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#E4E5E6] dark:bg-[#2A2D32] hover:border-[#00B068] border border-transparent font-medium uppercase text-xs sm:text-sm tracking-wider transition-all"
          >
            <FileDown className="w-4 h-4 text-[#00B068]" />
            {t.hero.ctaFrontend}
          </a>

          <div className="flex items-center gap-2 ml-auto sm:ml-2">
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-3 rounded-xl bg-[#E4E5E6] dark:bg-[#2A2D32] hover:text-[#00B068] transition-colors"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-3 rounded-xl bg-[#E4E5E6] dark:bg-[#2A2D32] hover:text-[#00B068] transition-colors"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.socials.telegram}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="p-3 rounded-xl bg-[#E4E5E6] dark:bg-[#2A2D32] hover:text-[#00B068] transition-colors"
            >
              <Send className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {t.hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-2xl bg-[#E4E5E6]/70 dark:bg-[#2A2D32]/70 border border-black/5 dark:border-white/5"
            >
              <div className="font-display text-3xl sm:text-4xl text-[#00B068] dark:text-[#14C57C] mb-1">
                {stat.value}
              </div>
              <div className="text-sm opacity-75">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div id="skills" className="py-8 overflow-hidden select-none">
        <div className="bg-[#BCDFD1] dark:bg-[#214136] py-5 relative z-10">
          <div className="animate-marquee flex items-center gap-8">
            {[...TECH_SKILLS, ...TECH_SKILLS].map((skill, idx) => (
              <span
                key={`top-${idx}`}
                className="flex items-center gap-8 text-2xl sm:text-3xl font-medium uppercase tracking-wide whitespace-nowrap"
              >
                <span>{skill}</span>
                <span className="w-2 h-2 rounded-xs bg-[#00B068] dark:bg-[#14C57C]" />
              </span>
            ))}
          </div>
        </div>

        <div className="bg-[#E4E5E6] dark:bg-[#2A2D32] py-5 -rotate-1 scale-105">
          <div className="animate-marquee flex items-center gap-8">
            {[...TECH_SKILLS, ...TECH_SKILLS].reverse().map((skill, idx) => (
              <span
                key={`bot-${idx}`}
                className="flex items-center gap-8 text-2xl sm:text-3xl font-medium uppercase tracking-wide text-[#00B068] dark:text-[#14C57C] whitespace-nowrap"
              >
                <span>{skill}</span>
                <span className="w-2 h-2 rounded-xs bg-[#292929] dark:bg-[#F0F0F0]" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
