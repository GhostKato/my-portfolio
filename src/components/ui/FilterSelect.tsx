"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface FilterOption<T extends string> {
  value: T;
  label: string;
}

interface FilterSelectProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: FilterOption<T>[];
  prefix?: string;
}

export function FilterSelect<T extends string>({
  value,
  onChange,
  options,
  prefix,
}: FilterSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectedOption =
    options.find((opt) => opt.value === value) ?? options[0];
  const isFiltered = value !== "all";

  return (
    <div ref={containerRef} className="relative inline-flex w-full lg:w-auto">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`w-full inline-flex items-center justify-between gap-2 h-10 px-3.5 rounded-xl text-xs font-medium leading-none border transition-colors ${
          isFiltered
            ? "bg-accent/15 border-accent text-accent-active-text dark:text-accent-bright"
            : "bg-surface-light dark:bg-surface-dark border-transparent hover:border-accent/60"
        }`}
      >
        <span className="grid grid-rows-[1fr] text-left min-w-0">
          {/* Видимое текущее значение */}
          <span className="col-start-1 row-start-1 truncate">
            {prefix && (
              <span className="opacity-60 font-normal mr-1">{prefix}:</span>
            )}
            {selectedOption?.label}
          </span>

          {/* Невидимые все варианты — фиксируют ширину кнопки на десктопе */}
          {options.map((opt) => (
            <span
              key={opt.value}
              aria-hidden="true"
              className="col-start-1 row-start-1 invisible h-0 overflow-hidden whitespace-nowrap pointer-events-none"
            >
              {prefix && <span className="font-normal mr-1">{prefix}:</span>}
              {opt.label}
            </span>
          ))}
        </span>

        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
            open
              ? "rotate-180 text-accent dark:text-accent-bright"
              : "opacity-70"
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 top-full mt-2 min-w-full w-max z-30 rounded-xl bg-bg-light dark:bg-surface-dark border border-black/10 dark:border-white/10 shadow-xl py-1.5 backdrop-blur-md"
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2 text-left text-xs transition-colors ${
                  active
                    ? "bg-accent text-white font-medium"
                    : "hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                <span className="whitespace-nowrap">{opt.label}</span>
                {active && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
