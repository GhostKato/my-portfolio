"use client";

import React from "react";
import Image from "next/image";
import { ALL_PROJECTS } from "@/data/profile";

const COLUMNS = [
  ALL_PROJECTS.filter((_, i) => i % 4 === 0),
  ALL_PROJECTS.filter((_, i) => i % 4 === 1),
  ALL_PROJECTS.filter((_, i) => i % 4 === 2),
  ALL_PROJECTS.filter((_, i) => i % 4 === 3),
];

const SIDE_MASK_STYLE: React.CSSProperties = {
  maskImage:
    "linear-gradient(to right, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,1) 100%)",
  WebkitMaskImage:
    "linear-gradient(to right, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,1) 100%)",
};

interface ProjectsWallProps {
  className?: string;
  opacityClassName?: string;
  withSideMask?: boolean;
  /** Загружать ли картинки сразу (true — для первого экрана, чтобы убрать предупреждение LCP) */
  eager?: boolean;
}

export function ProjectsWall({
  className = "",
  opacityClassName = "opacity-[0.28] dark:opacity-[0.17]",
  withSideMask = true,
  eager = true,
}: ProjectsWallProps) {
  return (
    <div
      aria-hidden="true"
      style={withSideMask ? SIDE_MASK_STYLE : undefined}
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-0 ${className}`}
    >
      <style>{`
        @keyframes projectsWallLoop {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(0, -50%, 0);
          }
        }
      `}</style>

      <div
        className={`absolute -inset-x-72 -top-[450px] bottom-0 flex items-start justify-center -rotate-45 ${opacityClassName}`}
      >
        <div className="grid grid-cols-4 gap-5 w-[1560px] shrink-0">
          {COLUMNS.map((col, colIdx) => {
            const halfTrack = [...col, ...col, ...col, ...col];
            const isStaggered = colIdx % 2 === 1;

            return (
              <div key={colIdx} className={isStaggered ? "-mt-32" : "mt-0"}>
                <div
                  className="flex flex-col will-change-transform"
                  style={{
                    animation: `projectsWallLoop ${65 + colIdx * 7}s linear infinite`,
                  }}
                >
                  {[0, 1].map((copyIdx) => (
                    <div
                      key={copyIdx}
                      className="flex flex-col gap-5 pb-5 shrink-0"
                    >
                      {halfTrack.map((project, idx) => (
                        <div
                          key={`${project.slug}-${copyIdx}-${idx}`}
                          className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-black/25 dark:border-white/15 bg-zinc-200 dark:bg-surface-dark shadow-md"
                        >
                          <Image
                            src={project.imageTitle}
                            alt=""
                            fill
                            sizes="380px"
                            loading={eager && copyIdx === 0 ? "eager" : "lazy"}
                            className="object-cover object-top"
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Плавное затухание сверху и снизу в цвет фона секции */}
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-bg-light dark:from-bg-dark to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg-light dark:from-bg-dark to-transparent" />
    </div>
  );
}
