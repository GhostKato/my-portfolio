"use client";

import React from "react";
import { TECH_SKILLS } from "@/data/profile";

export function RunningSkills() {
  return (
    <div className="py-8 overflow-hidden select-none">
      <div className="bg-marquee-light dark:bg-marquee-dark py-5 relative z-10">
        <div className="animate-marquee flex items-center gap-8">
          {[...TECH_SKILLS, ...TECH_SKILLS].map((skill, idx) => (
            <span
              key={`top-${idx}`}
              className="flex items-center gap-8 text-2xl sm:text-3xl font-medium uppercase tracking-wide whitespace-nowrap"
            >
              <span>{skill}</span>
              <span className="w-2 h-2 rounded-xs bg-accent dark:bg-accent-bright" />
            </span>
          ))}
        </div>
      </div>

      <div className="bg-surface-light dark:bg-surface-dark py-5 -rotate-1 scale-105">
        <div className="animate-marquee flex items-center gap-8">
          {[...TECH_SKILLS, ...TECH_SKILLS].reverse().map((skill, idx) => (
            <span
              key={`bot-${idx}`}
              className="flex items-center gap-8 text-2xl sm:text-3xl font-medium uppercase tracking-wide text-accent dark:text-accent-bright whitespace-nowrap"
            >
              <span>{skill}</span>
              <span className="w-2 h-2 rounded-xs bg-ink-light dark:bg-bg-light" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
