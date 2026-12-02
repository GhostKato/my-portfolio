"use client";

import React from "react";
import {
  Cpu,
  Code2,
  Server,
  Wrench,
  Sparkles,
  Languages as LanguagesIcon,
} from "lucide-react";
import { SKILL_CATEGORIES, SOFT_SKILLS, LANGUAGES } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  frontend: <Code2 className="w-4 h-4 shrink-0" />,
  backend: <Server className="w-4 h-4 shrink-0" />,
  tools: <Wrench className="w-4 h-4 shrink-0" />,
};

export function SkillsSection() {
  const { locale, t } = useLocale();

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-wide mb-12">
        {t.skills.titleMain}{" "}
        <span className="text-accent dark:text-accent-bright">
          {t.skills.titleAccent}
        </span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-6">
        {/* 1. Левый прямоугольник — Технічні навички (подкатегория слева, плашки справа) */}
        <div className="p-6 sm:p-8 rounded-2xl bg-surface-light/70 dark:bg-surface-dark/70 border border-black/5 dark:border-white/5 flex flex-col justify-between gap-7">
          <div className="flex items-center gap-2.5 text-lg font-medium uppercase">
            <Cpu className="w-5 h-5 text-accent dark:text-accent-bright" />
            <h3>{t.skills.techTitle}</h3>
          </div>

          <div className="divide-y divide-black/10 dark:divide-white/10">
            {SKILL_CATEGORIES.map((group) => (
              <div
                key={group.id}
                className="py-5 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-[230px_1fr] gap-3 md:gap-6 items-start"
              >
                <div className="flex items-center gap-2 text-accent dark:text-accent-bright text-sm font-medium uppercase tracking-wide md:pt-2">
                  {CATEGORY_ICONS[group.id] ?? (
                    <Code2 className="w-4 h-4 shrink-0" />
                  )}
                  <h4>{group.title[locale]}</h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-bg-light dark:bg-bg-dark border border-black/5 dark:border-white/5 hover:border-accent/50 dark:hover:border-accent-bright/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Правый компактный прямоугольник — Мови */}
        <div className="p-6 sm:p-7 rounded-2xl bg-surface-light/70 dark:bg-surface-dark/70 border border-black/5 dark:border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-lg font-medium uppercase mb-6">
              <LanguagesIcon className="w-5 h-5 text-accent dark:text-accent-bright" />
              <h3>{t.skills.languagesTitle}</h3>
            </div>

            <div className="space-y-5">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.name.en}
                  className="relative pl-4 border-l-2 border-accent dark:border-accent-bright"
                >
                  <div className="font-medium text-base sm:text-lg mb-0.5">
                    {lang.name[locale]}
                  </div>
                  <div className="text-xs sm:text-sm text-accent dark:text-accent-bright font-medium">
                    {lang.level[locale]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Нижний прямоугольник на всю ширину — Гнучкі навички */}
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-surface-light/70 dark:bg-surface-dark/70 border border-black/5 dark:border-white/5 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="flex items-center gap-2.5 text-lg font-medium uppercase shrink-0">
            <Sparkles className="w-5 h-5 text-accent dark:text-accent-bright" />
            <h3>{t.skills.softTitle}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1 lg:max-w-4xl">
            {SOFT_SKILLS[locale].map((item) => (
              <div
                key={item}
                className="px-4 py-3 rounded-xl text-xs sm:text-sm font-medium bg-bg-light dark:bg-bg-dark border border-black/5 dark:border-white/5 flex items-center justify-center gap-2.5 text-center"
              >
                <span className="w-2 h-2 rounded-full bg-accent dark:bg-accent-bright shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
