"use client";

import React, { useState, useEffect } from "react";
import { Clock, GraduationCap, Briefcase, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";

export function AboutSection() {
  const { locale, t } = useLocale();
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: PERSONAL_INFO.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setTime(formatter.format(new Date()));
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="about"
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-wide mb-12">
        {t.about.titleMain}{" "}
        <span className="text-[#00B068] dark:text-[#14C57C]">
          {t.about.titleAccent}
        </span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-[#E4E5E6]/70 dark:bg-[#2A2D32]/70 border border-black/5 dark:border-white/5 flex flex-col justify-between">
          <div>
            <h3 className="text-xl sm:text-2xl font-medium uppercase mb-4 text-[#00B068] dark:text-[#14C57C]">
              {t.about.bioTitle}
            </h3>
            <p className="font-light leading-relaxed mb-4 opacity-90">
              {t.about.bioP1}
            </p>
            <p className="font-light leading-relaxed opacity-90">
              {t.about.bioP2}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm">
            <span className="inline-flex items-center gap-2 opacity-80">
              <MapPin className="w-4 h-4 text-[#00B068]" />
              {PERSONAL_INFO.location[locale]}
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[#00B068] dark:text-[#14C57C]">
              <Clock className="w-4 h-4" />
              {t.about.localTimeLabel}: {time || "12:00:00"}
            </span>
          </div>
        </div>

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
                <div className="text-xs text-[#00B068] dark:text-[#14C57C] font-medium mb-1">
                  {edu.period}
                </div>
                <div className="font-medium text-sm sm:text-base">
                  {edu.title}
                </div>
                <div className="text-xs sm:text-sm opacity-70 mt-0.5">
                  {edu.place}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 p-6 sm:p-8 rounded-2xl bg-[#E4E5E6]/70 dark:bg-[#2A2D32]/70 border border-black/5 dark:border-white/5">
          <div className="flex items-center gap-2.5 text-lg font-medium uppercase mb-6">
            <Briefcase className="w-5 h-5 text-[#00B068]" />
            <h3>{t.about.experienceTitle}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.about.experience.map((exp) => (
              <div
                key={exp.title}
                className="p-4 rounded-xl bg-[#F0F0F0] dark:bg-[#1E2023]"
              >
                <div className="text-xs text-[#00B068] dark:text-[#14C57C] font-medium mb-1">
                  {exp.period}
                </div>
                <div className="font-medium text-base">{exp.title}</div>
                <div className="text-sm opacity-75 mt-1">{exp.place}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
