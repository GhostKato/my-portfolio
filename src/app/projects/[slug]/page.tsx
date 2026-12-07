"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { ALL_PROJECTS } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectBadges } from "@/components/ui/ProjectBadges";
import { ProjectLinks } from "@/components/ui/ProjectLinks";
import { MarkdownViewer } from "@/components/ui/MarkdownViewer";

function ProjectDetailContent() {
  const params = useParams<{ slug: string }>();
  const { locale, t } = useLocale();
  const [markdown, setMarkdown] = useState<string | null>(null);

  const project = ALL_PROJECTS.find((p) => p.slug === params.slug);

  useEffect(() => {
    if (!project) return;
    let active = true;

    async function loadReadme() {
      try {
        const mod = await import(`@/data/${project!.slug}/${locale}.md`);
        if (active) setMarkdown(mod.default);
      } catch {
        try {
          const fallback = await import(`@/data/${project!.slug}/en.md`);
          if (active) setMarkdown(fallback.default);
        } catch {
          if (active) setMarkdown(null);
        }
      }
    }

    loadReadme();
    return () => {
      active = false;
    };
  }, [locale, project]);

  if (!project) return notFound();

  return (
    <PageShell>
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm opacity-75 hover:text-accent mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          {locale === "en" ? "Back to projects" : "Назад до проєктів"}
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-x-4 gap-y-3 mb-3">
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wide">
            {project.title}
          </h1>

          <ProjectBadges project={project} size="md" />
        </div>

        <div className="text-xs sm:text-sm font-medium uppercase tracking-wider mb-6">
          <span className="text-accent dark:text-accent-bright">
            {t.projects.roleLabel}:
          </span>{" "}
          <span className="opacity-80">{project.role[locale]}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-lg text-xs font-medium bg-surface-light dark:bg-surface-dark"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pb-8 mb-10 border-b border-black/10 dark:border-white/10">
          <ProjectLinks project={project} size="md" />
        </div>

        {markdown ? (
          <MarkdownViewer content={markdown} fallbackAlt={project.title} />
        ) : (
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-medium uppercase mb-3">
                {locale === "en" ? "Overview" : "Опис проєкту"}
              </h2>
              <p className="font-normal leading-relaxed opacity-90">
                {project.fullDescription[locale]}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium uppercase mb-4">
                {locale === "en"
                  ? "Key Engineering Highlights"
                  : "Ключові технічні рішення"}
              </h2>
              <ul className="space-y-3">
                {project.highlights[locale].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-normal">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-black/10 dark:border-white/10 flex flex-col-reverse lg:flex-row lg:items-center lg:justify-between gap-7 lg:gap-6">
          <Link
            href="/#projects"
            className="inline-flex items-center justify-center lg:justify-start gap-2 text-sm opacity-75 hover:text-accent transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            {locale === "en" ? "Back to projects" : "Назад до проєктів"}
          </Link>

          <ProjectLinks project={project} size="md" />
        </div>
      </main>
    </PageShell>
  );
}

export default function ProjectDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center opacity-60">
          Loading...
        </div>
      }
    >
      <ProjectDetailContent />
    </Suspense>
  );
}
