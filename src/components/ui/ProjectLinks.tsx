"use client";

import React, { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import type { ProjectItem } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { VideoDemoModal } from "@/components/ui/VideoDemoModal";

interface ProjectLinksProps {
  project: ProjectItem;
  size?: "sm" | "md";
}

export function ProjectLinks({ project, size = "sm" }: ProjectLinksProps) {
  const { t } = useLocale();
  const [videoOpen, setVideoOpen] = useState(false);

  const linksCount = [
    project.fullstackGithubUrl,
    project.frontendGithubUrl,
    project.backendGithubUrl,
    project.videoDemoUrl,
    project.liveDemoUrl,
  ].filter(Boolean).length;

  const isSmall = size === "sm";
  const btnClass = isSmall
    ? `inline-flex items-center justify-center ${
        linksCount >= 4 ? "gap-1 px-2" : "gap-1.5 px-3"
      } h-8 w-[114px] rounded-lg text-xs leading-none whitespace-nowrap`
    : "inline-flex items-center justify-center gap-2 h-11 w-[146px] px-4 rounded-xl text-sm font-medium leading-none whitespace-nowrap";

  const iconClass = isSmall ? "w-3.5 h-3.5 shrink-0" : "w-4 h-4 shrink-0";
  const repoBgClass = isSmall
    ? "bg-bg-light dark:bg-bg-dark hover:text-accent transition-colors"
    : "bg-surface-light dark:bg-surface-dark hover:text-accent transition-colors";

  const containerLayout = !isSmall
    ? linksCount >= 4
      ? "grid grid-cols-2 w-fit mx-auto lg:w-auto lg:mx-0 lg:flex lg:flex-wrap lg:items-center lg:justify-end gap-3 lg:gap-4"
      : "flex flex-wrap items-center justify-center lg:justify-end gap-3 lg:gap-4"
    : linksCount >= 4
      ? "flex flex-col @[236px]:grid @[236px]:grid-cols-2 @[560px]:flex @[560px]:flex-row @[560px]:items-center @[560px]:justify-end gap-2 @[236px]:gap-1.5"
      : linksCount === 3
        ? "flex flex-col @[236px]:flex-row @[236px]:flex-wrap items-center justify-center @[500px]:justify-end gap-2"
        : "flex flex-col @[358px]:flex-row items-center justify-center @[500px]:justify-end gap-2";

  return (
    <>
      <div className={containerLayout}>
        {project.fullstackGithubUrl && (
          <a
            href={project.fullstackGithubUrl}
            target="_blank"
            rel="noreferrer"
            className={`${btnClass} ${repoBgClass}`}
          >
            <GithubIcon className={iconClass} />
            <span>Full-Stack</span>
          </a>
        )}

        {project.frontendGithubUrl && (
          <a
            href={project.frontendGithubUrl}
            target="_blank"
            rel="noreferrer"
            className={`${btnClass} ${repoBgClass}`}
          >
            <GithubIcon className={iconClass} />
            <span>Front-End</span>
          </a>
        )}

        {project.backendGithubUrl && (
          <a
            href={project.backendGithubUrl}
            target="_blank"
            rel="noreferrer"
            className={`${btnClass} ${repoBgClass}`}
          >
            <GithubIcon className={iconClass} />
            <span>Back-End</span>
          </a>
        )}

        {project.videoDemoUrl && (
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className={`${btnClass} ${
              !project.liveDemoUrl
                ? "bg-accent text-white hover:bg-accent-hover transition-colors"
                : repoBgClass
            }`}
          >
            <Play className={iconClass} />
            <span>Video Demo</span>
          </button>
        )}

        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noreferrer"
            className={`${btnClass} bg-accent text-white hover:bg-accent-hover transition-colors`}
          >
            <ExternalLink className={iconClass} />
            <span>{t.projects.liveDemo}</span>
          </a>
        )}
      </div>

      {project.videoDemoUrl && (
        <VideoDemoModal
          open={videoOpen}
          onClose={() => setVideoOpen(false)}
          title={project.title}
          videoUrl={project.videoDemoUrl}
        />
      )}
    </>
  );
}
