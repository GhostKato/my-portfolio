"use client";

import React, { useState, useSyncExternalStore } from "react";
import { RotateCcw, ChevronDown, ChevronUp } from "lucide-react";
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

const INITIAL_VISIBLE = 4;
const LOAD_STEP = 4;

interface StoredFilters {
  stack: ProjectStackFilter;
  projectType: ProjectTypeFilter;
  collaboration: CollaborationFilter;
  role: MyRoleFilter;
  visibleCount: number;
}

const DEFAULT_FILTERS: StoredFilters = {
  stack: "all",
  projectType: "all",
  collaboration: "all",
  role: "all",
  visibleCount: INITIAL_VISIBLE,
};

const STORAGE_KEY = "portfolio-project-filters";
const emptySubscribe = () => () => {};

function readStoredFilters(): StoredFilters {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_FILTERS;
    const parsed = JSON.parse(raw);
    return {
      stack: parsed.stack ?? "all",
      projectType: parsed.projectType ?? "all",
      collaboration: parsed.collaboration ?? "all",
      role: parsed.role ?? "all",
      visibleCount:
        typeof parsed.visibleCount === "number" &&
        parsed.visibleCount >= INITIAL_VISIBLE
          ? parsed.visibleCount
          : INITIAL_VISIBLE,
    };
  } catch {
    return DEFAULT_FILTERS;
  }
}

export function ProjectsSection() {
  const { locale, t } = useLocale();
  const [overrideFilters, setOverrideFilters] = useState<StoredFilters | null>(
    null,
  );

  const savedRaw = useSyncExternalStore(
    emptySubscribe,
    () => {
      try {
        return sessionStorage.getItem(STORAGE_KEY);
      } catch {
        return null;
      }
    },
    () => null,
  );

  const filters: StoredFilters =
    overrideFilters ?? (savedRaw ? readStoredFilters() : DEFAULT_FILTERS);

  const {
    stack: stackFilter,
    projectType: projectTypeFilter,
    collaboration: collaborationFilter,
    role: roleFilter,
    visibleCount,
  } = filters;

  const updateFilters = (updater: (prev: StoredFilters) => StoredFilters) => {
    setOverrideFilters((prev) => {
      const current = prev ?? readStoredFilters();
      const next = updater(current);
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Игнорируем ошибки приватного режима или переполнения storage
      }
      return next;
    });
  };

  const hasBackendProjects = ALL_PROJECTS.some(
    (p) => p.stackType === "backend",
  );
  const hasBackendRole = ALL_PROJECTS.some((p) => p.roleType === "backend");

  const stackOptions: FilterOption<ProjectStackFilter>[] = [
    { value: "all", label: t.projects.filters.all },
    { value: "frontend", label: t.projects.filters.frontend },
    { value: "fullstack", label: t.projects.filters.fullstack },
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
    { value: "frontend", label: t.projects.filters.frontendDev },
    { value: "fullstack", label: t.projects.filters.fullstackDev },
    ...(hasBackendRole
      ? [{ value: "backend" as const, label: t.projects.filters.backendDev }]
      : []),
    { value: "team-lead", label: t.projects.filters.teamLead },
  ];

  const handleCollaborationChange = (val: CollaborationFilter) => {
    updateFilters((prev) => ({
      ...prev,
      collaboration: val,
      role:
        val === "individual" && prev.role === "team-lead" ? "all" : prev.role,
      visibleCount: INITIAL_VISIBLE,
    }));
  };

  const handleRoleChange = (val: MyRoleFilter) => {
    updateFilters((prev) => ({
      ...prev,
      role: val,
      collaboration: val === "team-lead" ? "team" : prev.collaboration,
      visibleCount: INITIAL_VISIBLE,
    }));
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

  const visibleProjects = filtered.slice(0, visibleCount);
  const remainingCount = filtered.length - visibleProjects.length;
  const canShowLess =
    filtered.length > INITIAL_VISIBLE &&
    visibleProjects.length > INITIAL_VISIBLE;

  const hasActiveFilters =
    stackFilter !== "all" ||
    projectTypeFilter !== "all" ||
    collaborationFilter !== "all" ||
    roleFilter !== "all";

  const resetFilters = () => {
    updateFilters(() => DEFAULT_FILTERS);
  };

  const handleShowMore = () => {
    updateFilters((prev) => ({
      ...prev,
      visibleCount: prev.visibleCount + LOAD_STEP,
    }));
  };

  const handleShowLess = () => {
    updateFilters((prev) => ({
      ...prev,
      visibleCount: INITIAL_VISIBLE,
    }));
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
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

        <div className="grid grid-cols-2 lg:flex lg:flex-wrap lg:items-center gap-2.5">
          <FilterSelect
            prefix={t.projects.filters.stackLabel}
            value={stackFilter}
            onChange={(val) =>
              updateFilters((prev) => ({
                ...prev,
                stack: val,
                visibleCount: INITIAL_VISIBLE,
              }))
            }
            options={stackOptions}
          />

          <FilterSelect
            prefix={t.projects.filters.projectTypeLabel}
            value={projectTypeFilter}
            onChange={(val) =>
              updateFilters((prev) => ({
                ...prev,
                projectType: val,
                visibleCount: INITIAL_VISIBLE,
              }))
            }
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
            className="col-span-2 lg:col-span-1 inline-flex items-center justify-center gap-1.5 h-10 px-3.5 rounded-xl text-xs font-medium leading-none whitespace-nowrap shrink-0 border border-transparent bg-surface-light dark:bg-surface-dark transition-colors enabled:hover:border-accent/60 enabled:hover:text-accent enabled:dark:hover:text-accent-bright disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>{t.projects.filters.reset}</span>
          </button>
        </div>
      </div>

      {visibleProjects.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                priority={index < 4}
              />
            ))}
          </div>

          {(remainingCount > 0 || canShowLess) && (
            <div className="mt-10 flex flex-col w-full max-w-[220px] mx-auto sm:max-w-none sm:w-auto sm:flex-row items-center justify-center gap-3 sm:gap-4">
              {canShowLess && (
                <button
                  type="button"
                  onClick={handleShowLess}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-medium leading-none whitespace-nowrap bg-surface-light dark:bg-surface-dark hover:text-accent transition-colors"
                >
                  <span>{t.projects.showLess}</span>
                  <ChevronUp className="w-4 h-4 shrink-0" />
                </button>
              )}

              {remainingCount > 0 && (
                <button
                  type="button"
                  onClick={handleShowMore}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-medium leading-none whitespace-nowrap bg-accent text-white hover:bg-accent-hover transition-colors"
                >
                  <span>
                    {t.projects.showMore} ({remainingCount})
                  </span>
                  <ChevronDown className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          )}
        </>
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
