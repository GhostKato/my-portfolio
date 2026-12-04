"use client";

import React, { useEffect } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  FileDown,
  Mail,
  FolderGit2,
  SunMoon,
  Languages,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { PERSONAL_INFO, ALL_PROJECTS } from "@/data/profile";
import { useLocale } from "@/components/providers/Providers";

interface CommandPaletteProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export function CommandPalette({ open, setOpen }: CommandPaletteProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { locale, setLocale, t } = useLocale();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.code === "KeyK" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }

      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [setOpen]);

  if (!open) return null;

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    toast.success(t.contact.copied);
    setOpen(false);
  };

  return (
    <div
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
    >
      <Command
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-bg-light dark:bg-surface-dark border border-black/10 dark:border-white/10 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center border-b border-black/10 dark:border-white/10 px-4">
          <Command.Input
            autoFocus
            placeholder={
              locale === "en"
                ? "Type a command or search..."
                : "Введіть команду або пошук..."
            }
            className="w-full py-3.5 bg-transparent outline-none text-sm"
          />
          <button
            onClick={() => setOpen(false)}
            type="button"
            aria-label="Close"
            className="p-1.5 rounded-lg opacity-60 hover:opacity-100 hover:text-accent dark:hover:text-accent-bright transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <Command.List className="max-h-80 overflow-y-auto p-2 space-y-1 text-sm">
          <Command.Empty className="py-6 text-center opacity-60">
            No results found.
          </Command.Empty>

          <Command.Group
            heading={locale === "en" ? "Quick Actions" : "Швидкі дії"}
            className="px-2 py-1 text-xs opacity-60"
          >
            <Command.Item
              onSelect={copyEmail}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-accent aria-selected:text-white"
            >
              <Mail className="w-4 h-4" />
              <span>
                {t.contact.copyEmail} ({PERSONAL_INFO.email})
              </span>
            </Command.Item>

            <Command.Item
              onSelect={() => {
                window.open(PERSONAL_INFO.cvFiles.fullstack[locale], "_blank");
                setOpen(false);
              }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-accent aria-selected:text-white"
            >
              <FileDown className="w-4 h-4" />
              <span>
                {t.hero.ctaFullstack} ({locale.toUpperCase()})
              </span>
            </Command.Item>

            <Command.Item
              onSelect={() => {
                window.open(PERSONAL_INFO.cvFiles.frontend[locale], "_blank");
                setOpen(false);
              }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-accent aria-selected:text-white"
            >
              <FileDown className="w-4 h-4" />
              <span>
                {t.hero.ctaFrontend} ({locale.toUpperCase()})
              </span>
            </Command.Item>

            <Command.Item
              onSelect={() => {
                setTheme(resolvedTheme === "dark" ? "light" : "dark");
                setOpen(false);
              }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-accent aria-selected:text-white"
            >
              <SunMoon className="w-4 h-4" />
              <span>
                {locale === "en" ? "Toggle Dark / Light Theme" : "Змінити тему"}
              </span>
            </Command.Item>

            <Command.Item
              onSelect={() => {
                setLocale(locale === "en" ? "ua" : "en");
                setOpen(false);
              }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-accent aria-selected:text-white"
            >
              <Languages className="w-4 h-4" />
              <span>
                {locale === "en"
                  ? "Перемкнути на українську"
                  : "Switch to English"}
              </span>
            </Command.Item>
          </Command.Group>

          <Command.Group
            heading={t.nav.projects}
            className="px-2 py-1 text-xs opacity-60"
          >
            {ALL_PROJECTS.map((project) => (
              <Command.Item
                key={project.slug}
                onSelect={() => {
                  router.push(`/projects/${project.slug}`);
                  setOpen(false);
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer aria-selected:bg-accent aria-selected:text-white"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>{project.title}</span>
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
