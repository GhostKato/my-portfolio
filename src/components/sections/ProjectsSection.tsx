"use client";

import React, { useState } from "react";
import { ALL_PROJECTS, type ProjectCategory } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";
import { ProjectCard } from "@/components/ui/ProjectCard";

type FilterType = "all" | ProjectCategory;

export function ProjectsSection() {
  const { t } = useLocale();
  const [filter, setFilter] = useState<FilterType>("all");

  const filtered =
    filter === "all"
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.categories.includes(filter));

  const filterButtons: { key: FilterType; label: string }[] = [
    { key: "all", label: t.projects.filters.all },
    { key: "fullstack", label: t.projects.filters.fullstack },
    { key: "frontend", label: t.projects.filters.frontend },
    { key: "individual", label: t.projects.filters.individual },
    { key: "team", label: t.projects.filters.team },
    { key: "team-lead", label: t.projects.filters["team-lead"] },
  ];

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-wide">
          {t.projects.titleMain}{" "}
          <span className="text-[#00B068] dark:text-[#14C57C]">
            {t.projects.titleAccent}
          </span>
        </h2>

        <div className="flex flex-wrap gap-2">
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              onClick={() => setFilter(btn.key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                filter === btn.key
                  ? "bg-[#00B068] text-white"
                  : "bg-[#E4E5E6] dark:bg-[#2A2D32] hover:border-[#00B068] border border-transparent"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
