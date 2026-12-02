"use client";

import React, { useState, useEffect } from "react";
import { Clock, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";

export function SummarySection() {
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
        <span className="text-accent dark:text-accent-bright">
          {t.about.titleAccent}
        </span>
      </h2>

      <div className="p-6 sm:p-10 rounded-2xl bg-surface-light/70 dark:bg-surface-dark/70 border border-black/5 dark:border-white/5">
        <h3 className="text-xl sm:text-2xl font-medium uppercase mb-5 text-accent dark:text-accent-bright">
          {t.about.bioTitle}
        </h3>

        <div className="space-y-4 font-normal text-base sm:text-lg leading-relaxed opacity-90 max-w-4xl">
          <p>{t.about.bioP1}</p>
          <p>{t.about.bioP2}</p>
        </div>

        <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm">
          <span className="inline-flex items-center gap-2 opacity-80">
            <MapPin className="w-4 h-4 text-accent" />
            {PERSONAL_INFO.location[locale]}
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-accent dark:text-accent-bright">
            <Clock className="w-4 h-4" />
            {t.about.localTimeLabel}: {time || "12:00:00"}
          </span>
        </div>
      </div>
    </section>
  );
}
