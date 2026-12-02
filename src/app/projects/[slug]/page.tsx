"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ExternalLink, CheckCircle2 } from "lucide-react";
import { ALL_PROJECTS } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { GithubIcon } from "@/components/ui/BrandIcons";

function ProjectDetailContent() {
  const params = useParams<{ slug: string }>();
  const { locale, t } = useLocale();
  const [commandOpen, setCommandOpen] = useState(false);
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

  const isFullstack =
    Boolean(project.backendGithubUrl) ||
    project.categories.includes("fullstack");

  return (
    <div className="min-h-screen flex flex-col">
      <Header onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} setOpen={setCommandOpen} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm opacity-75 hover:text-[#00B068] mb-8">
          <ArrowLeft className="w-4 h-4" />
          {locale === "en" ? "Back to projects" : "Назад до проєктів"}
        </Link>

        <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wide mb-3">
          {project.title}
        </h1>

        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="inline-block px-3 py-1 rounded-md text-xs font-medium uppercase tracking-wider bg-[#00B068]/15 text-[#00B068] dark:text-[#14C57C]">
            {
              t.projects.types[
                project.categories.includes("team") ? "team" : "individual"
              ]
            }
          </span>

          <span className="inline-block px-3 py-1 rounded-md text-xs font-medium uppercase tracking-wider bg-black/5 dark:bg-white/10 text-[#292929] dark:text-[#F0F0F0]">
            {t.projects.appTypes[project.appType]}
          </span>

          <span
            className={`inline-block px-3 py-1 rounded-md text-xs font-medium uppercase tracking-wider ${
              isFullstack
                ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                : "bg-sky-500/15 text-sky-700 dark:text-sky-400"
            }`}>
            {isFullstack
              ? t.projects.stackBadges.fullstack
              : t.projects.stackBadges.frontend}
          </span>
        </div>

        <div className="text-xs sm:text-sm font-medium uppercase tracking-wider mb-6">
          <span className="text-[#00B068] dark:text-[#14C57C]">
            {t.projects.roleLabel}:
          </span>{" "}
          <span className="opacity-80">{project.role[locale]}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-lg text-xs font-medium bg-[#E4E5E6] dark:bg-[#2A2D32]">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 pb-8 mb-10 border-b border-black/10 dark:border-white/10">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E4E5E6] dark:bg-[#2A2D32] hover:text-[#00B068] text-sm font-medium transition-colors">
            <GithubIcon className="w-4 h-4" />
            {project.backendGithubUrl
              ? locale === "en"
                ? "Frontend GitHub"
                : "GitHub (Клієнт)"
              : t.projects.sourceCode}
          </a>

          {project.backendGithubUrl && (
            <a
              href={project.backendGithubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E4E5E6] dark:bg-[#2A2D32] hover:text-[#00B068] text-sm font-medium transition-colors">
              <GithubIcon className="w-4 h-4" />
              {locale === "en" ? "Backend GitHub" : "GitHub (Сервер)"}
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00B068] hover:bg-[#009156] text-white text-sm font-medium transition-colors">
              <ExternalLink className="w-4 h-4" />
              {t.projects.liveDemo}
            </a>
          )}
        </div>

        {markdown ? (
          <article className="space-y-4 font-light leading-relaxed">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide mt-10 mb-4 text-[#00B068] dark:text-[#14C57C]">
                    {children}
                  </h2>
                ),
                h2: ({ children }) => (
                  <h3 className="text-xl sm:text-2xl font-medium uppercase mt-8 mb-3 text-[#00B068] dark:text-[#14C57C]">
                    {children}
                  </h3>
                ),
                h3: ({ children }) => (
                  <h4 className="text-lg font-medium mt-6 mb-2">{children}</h4>
                ),
                p: ({ children }) => (
                  <p className="opacity-90 leading-relaxed mb-4">{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc pl-6 space-y-2 opacity-90 mb-4">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal pl-6 space-y-2 opacity-90 mb-4">
                    {children}
                  </ol>
                ),
                li: ({ children }) => <li className="pl-1">{children}</li>,
                code: ({ children }) => (
                  <code className="px-1.5 py-0.5 rounded bg-[#E4E5E6] dark:bg-[#2A2D32] font-mono text-xs sm:text-sm text-[#00B068] dark:text-[#14C57C]">
                    {children}
                  </code>
                ),
                pre: ({ children }) => (
                  <pre className="p-4 rounded-xl bg-[#E4E5E6] dark:bg-[#2A2D32] overflow-x-auto text-xs sm:text-sm font-mono my-4">
                    {children}
                  </pre>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#00B068] dark:text-[#14C57C] underline hover:opacity-80">
                    {children}
                  </a>
                ),
                img: ({ src, alt }) => (
                  <img
                    src={src}
                    alt={alt || project.title}
                    className="w-full rounded-2xl border border-black/10 dark:border-white/10 shadow-lg my-6"
                  />
                ),
              }}>
              {markdown}
            </ReactMarkdown>
          </article>
        ) : (
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-medium uppercase mb-3">
                {locale === "en" ? "Overview" : "Опис проєкту"}
              </h2>
              <p className="font-light leading-relaxed opacity-90">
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
                  <li key={item} className="flex items-start gap-3 font-light">
                    <CheckCircle2 className="w-5 h-5 text-[#00B068] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function ProjectDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center opacity-60">
          Loading...
        </div>
      }>
      <ProjectDetailContent />
    </Suspense>
  );
}
