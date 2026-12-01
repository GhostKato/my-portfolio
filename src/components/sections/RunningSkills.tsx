"use client";

import React from "react";
import { TECH_SKILLS } from "@/data/profile";

export function RunningSkills() {
  return (
    <div className="py-8 overflow-hidden select-none">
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
  );
}
