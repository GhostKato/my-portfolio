"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { ALL_PROJECTS, type ProjectCategory } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";
import { GithubIcon } from "@/components/ui/BrandIcons";

type FilterType = "all" | ProjectCategory;

export function ProjectsSection() {
  const { locale, t } = useLocale();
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
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              }`}>
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((project) => {
          const isFullstack =
            Boolean(project.backendGithubUrl) ||
            project.categories.includes("fullstack");

          return (
            <article
              key={project.slug}
              className="group rounded-2xl bg-[#E4E5E6]/70 dark:bg-[#2A2D32]/70 border border-black/5 dark:border-white/5 hover:border-[#00B068]/50 transition-all overflow-hidden flex flex-col justify-between p-6">
              <div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative h-52 sm:h-60 rounded-xl bg-gradient-to-br from-[#00B068]/20 to-[#1E2023] mb-6 overflow-hidden flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 z-10"
                  />
                  <span className="font-display text-3xl sm:text-4xl uppercase tracking-wider opacity-40">
                    {project.title}
                  </span>
                </Link>

                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-2">
                  <Link href={`/projects/${project.slug}`}>
                    <h3 className="text-2xl font-medium uppercase group-hover:text-[#00B068] dark:group-hover:text-[#14C57C] transition-colors">
                      {project.title}
                    </h3>
                  </Link>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-medium uppercase tracking-wider bg-[#00B068]/15 text-[#00B068] dark:text-[#14C57C]">
                      {
                        t.projects.types[
                          project.categories.includes("team")
                            ? "team"
                            : "individual"
                        ]
                      }
                    </span>

                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-medium uppercase tracking-wider bg-black/5 dark:bg-white/10 text-[#292929] dark:text-[#F0F0F0]">
                      {t.projects.appTypes[project.appType]}
                    </span>

                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-md text-[11px] font-medium uppercase tracking-wider ${
                        isFullstack
                          ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                          : "bg-sky-500/15 text-sky-700 dark:text-sky-400"
                      }`}>
                      {isFullstack
                        ? t.projects.stackBadges.fullstack
                        : t.projects.stackBadges.frontend}
                    </span>
                  </div>
                </div>

                <div className="text-xs font-medium uppercase tracking-wider mb-4">
                  <span className="text-[#00B068] dark:text-[#14C57C]">
                    {t.projects.roleLabel}:
                  </span>{" "}
                  <span className="opacity-80">{project.role[locale]}</span>
                </div>

                <p className="text-sm font-light opacity-80 leading-relaxed mb-5">
                  {project.shortDescription[locale]}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs bg-[#F0F0F0] dark:bg-[#1E2023] opacity-85">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/10 dark:border-white/10">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00B068] dark:text-[#14C57C] hover:underline">
                  {t.projects.viewCase}
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-[#F0F0F0] dark:bg-[#1E2023] hover:text-[#00B068] transition-colors">
                    <GithubIcon className="w-3.5 h-3.5" />
                    {project.backendGithubUrl
                      ? "Frontend"
                      : t.projects.sourceCode}
                  </a>

                  {project.backendGithubUrl && (
                    <a
                      href={project.backendGithubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-[#F0F0F0] dark:bg-[#1E2023] hover:text-[#00B068] transition-colors">
                      <GithubIcon className="w-3.5 h-3.5" />
                      Backend
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-[#00B068] text-white hover:bg-[#009156] transition-colors">
                      <ExternalLink className="w-3.5 h-3.5" />
                      {t.projects.liveDemo}
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
