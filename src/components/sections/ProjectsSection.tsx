"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  ALL_PROJECTS,
  type ProjectCollaborationType,
  type ProjectRoleType,
  type ProjectStackType,
  type ProjectType,
} from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FilterSelect, type FilterOption } from "@/components/ui/FilterSelect";

type ProjectStackFilter = "all" | ProjectStackType;
type ProjectTypeFilter = "all" | ProjectType;
type CollaborationFilter = "all" | ProjectCollaborationType;
type MyRoleFilter = "all" | ProjectRoleType | "team-lead";

export function ProjectsSection() {
  const { locale, t } = useLocale();
  const [stackFilter, setStackFilter] = useState<ProjectStackFilter>("all");
  const [projectTypeFilter, setProjectTypeFilter] =
    useState<ProjectTypeFilter>("all");
  const [collaborationFilter, setCollaborationFilter] =
    useState<CollaborationFilter>("all");
  const [roleFilter, setRoleFilter] = useState<MyRoleFilter>("all");

  const hasBackendProjects = ALL_PROJECTS.some(
    (p) => p.stackType === "backend",
  );
  const hasBackendRole = ALL_PROJECTS.some((p) => p.roleType === "backend");

  const stackOptions: FilterOption<ProjectStackFilter>[] = [
    { value: "all", label: t.projects.filters.all },
    { value: "fullstack", label: t.projects.filters.fullstack },
    { value: "frontend", label: t.projects.filters.frontend },
    ...(hasBackendProjects
      ? [{ value: "backend" as const, label: t.projects.filters.backend }]
      : []),
  ];

  const projectTypeOptions: FilterOption<ProjectTypeFilter>[] = [
    { value: "all", label: t.projects.filters.all },
    { value: "website", label: t.projects.filters.website },
    { value: "webapp", label: t.projects.filters.webapp },
    { value: "mobileapp", label: t.projects.filters.mobileapp },
  ];

  const collaborationOptions: FilterOption<CollaborationFilter>[] = [
    { value: "all", label: t.projects.filters.all },
    { value: "individual", label: t.projects.filters.individual },
    { value: "team", label: t.projects.filters.team },
  ];

  const roleOptions: FilterOption<MyRoleFilter>[] = [
    { value: "all", label: t.projects.filters.all },
    { value: "fullstack", label: t.projects.filters.fullstackDev },
    { value: "frontend", label: t.projects.filters.frontendDev },
    ...(hasBackendRole
      ? [{ value: "backend" as const, label: t.projects.filters.backendDev }]
      : []),
    { value: "team-lead", label: t.projects.filters.teamLead },
  ];

  const handleCollaborationChange = (val: CollaborationFilter) => {
    setCollaborationFilter(val);
    if (val === "individual" && roleFilter === "team-lead") {
      setRoleFilter("all");
    }
  };

  const handleRoleChange = (val: MyRoleFilter) => {
    setRoleFilter(val);
    if (val === "team-lead") {
      setCollaborationFilter("team");
    }
  };

  const filtered = ALL_PROJECTS.filter((project) => {
    const matchStack =
      stackFilter === "all" || project.stackType === stackFilter;

    const matchProjectType =
      projectTypeFilter === "all" || project.projectType === projectTypeFilter;

    const matchCollaboration =
      collaborationFilter === "all" ||
      project.collaborationType === collaborationFilter;

    const matchRole =
      roleFilter === "all" ||
      (roleFilter === "team-lead"
        ? Boolean(project.isTeamLead)
        : project.roleType === roleFilter);

    return matchStack && matchProjectType && matchCollaboration && matchRole;
  });

  const hasActiveFilters =
    stackFilter !== "all" ||
    projectTypeFilter !== "all" ||
    collaborationFilter !== "all" ||
    roleFilter !== "all";

  const resetFilters = () => {
    setStackFilter("all");
    setProjectTypeFilter("all");
    setCollaborationFilter("all");
    setRoleFilter("all");
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-6 mb-12">
        <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-wide">
          {t.projects.titleMain}{" "}
          <span className="text-accent dark:text-accent-bright">
            {t.projects.titleAccent}
          </span>
        </h2>

        <div className="flex flex-wrap items-center gap-2.5">
          <FilterSelect
            prefix={t.projects.filters.stackLabel}
            value={stackFilter}
            onChange={setStackFilter}
            options={stackOptions}
          />

          <FilterSelect
            prefix={t.projects.filters.projectTypeLabel}
            value={projectTypeFilter}
            onChange={setProjectTypeFilter}
            options={projectTypeOptions}
          />

          <FilterSelect
            prefix={t.projects.filters.formatLabel}
            value={collaborationFilter}
            onChange={handleCollaborationChange}
            options={collaborationOptions}
          />

          <FilterSelect
            prefix={t.projects.filters.roleLabel}
            value={roleFilter}
            onChange={handleRoleChange}
            options={roleOptions}
          />

          <button
            type="button"
            onClick={resetFilters}
            disabled={!hasActiveFilters}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 rounded-xl text-xs font-medium leading-none whitespace-nowrap shrink-0 border border-transparent bg-surface-light dark:bg-surface-dark transition-colors enabled:hover:border-accent/60 enabled:hover:text-accent enabled:dark:hover:text-accent-bright disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>{t.projects.filters.reset}</span>
          </button>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="p-12 rounded-2xl bg-surface-light/50 dark:bg-surface-dark/50 border border-black/5 dark:border-white/5 text-center space-y-4">
          <p className="text-base sm:text-lg opacity-75">
            {locale === "en"
              ? "No projects match the selected filters."
              : "Немає проєктів за обраними фільтрами."}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.projects.filters.reset}</span>
          </button>
        </div>
      )}
    </section>
  );
}
