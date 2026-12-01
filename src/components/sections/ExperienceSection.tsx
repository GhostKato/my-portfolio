"use client";

import React from "react";
import { GraduationCap, Briefcase, Award } from "lucide-react";
import { useLocale } from "@/components/providers/Providers";

export function ExperienceSection() {
  const { locale, t } = useLocale();

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-wide mb-12">
        {locale === "en" ? "Experience &" : "Досвід та"}{" "}
        <span className="text-[#00B068] dark:text-[#14C57C]">
          {locale === "en" ? "Education" : "Освіта"}
        </span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Левый блок (2/3 ширины) — Досвід роботи (Должность -> Компания -> Дата) */}
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-[#E4E5E6]/70 dark:bg-[#2A2D32]/70 border border-black/5 dark:border-white/5">
          <div className="flex items-center gap-2.5 text-lg font-medium uppercase mb-6">
            <Briefcase className="w-5 h-5 text-[#00B068]" />
            <h3>{t.about.experienceTitle}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {t.about.experience.map((exp) => (
              <div
                key={exp.title}
                className="relative pl-4 border-l-2 border-[#00B068]"
              >
                <div className="font-medium text-base sm:text-lg">
                  {exp.title}
                </div>
                <div className="text-sm font-medium opacity-85 mt-0.5">
                  {exp.company}
                </div>
                <div className="text-xs text-[#00B068] dark:text-[#14C57C] font-medium mt-1 mb-3">
                  {exp.period}
                </div>

                <ul className="space-y-1.5 text-xs sm:text-sm opacity-80 list-disc pl-4">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-3 border-t border-black/10 dark:border-white/10 flex items-start gap-2 text-xs sm:text-sm">
                  <Award className="w-4 h-4 text-[#00B068] dark:text-[#14C57C] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium">
                      {t.about.achievementLabel}:
                    </strong>{" "}
                    <span className="opacity-85">{exp.achievement}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Правый блок (1/3 ширины) — Освіта (Учебное заведение -> Дата -> Специальность) */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#E4E5E6]/70 dark:bg-[#2A2D32]/70 border border-black/5 dark:border-white/5">
          <div className="flex items-center gap-2.5 text-lg font-medium uppercase mb-6">
            <GraduationCap className="w-5 h-5 text-[#00B068]" />
            <h3>{t.about.educationTitle}</h3>
          </div>

          <div className="space-y-6">
            {t.about.education.map((edu) => (
              <div
                key={edu.title}
                className="relative pl-4 border-l-2 border-[#00B068]"
              >
                <div className="font-medium text-sm sm:text-base">
                  {edu.place}
                </div>
                <div className="text-xs text-[#00B068] dark:text-[#14C57C] font-medium my-1">
                  {edu.period}
                </div>
                <div className="text-xs sm:text-sm opacity-80">{edu.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
