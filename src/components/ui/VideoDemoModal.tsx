"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface VideoDemoModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  videoUrl: string;
}

function parseVideoSource(url: string): {
  type: "iframe" | "video";
  src: string;
} {
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url)) {
    return { type: "video", src: url };
  }

  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  );
  if (ytMatch?.[1]) {
    const embedUrl = new URL("https://www.youtube.com");
    embedUrl.pathname = `/embed/${ytMatch[1]}`;
    embedUrl.searchParams.set("autoplay", "1");
    embedUrl.searchParams.set("rel", "0");
    return { type: "iframe", src: embedUrl.toString() };
  }

  if (url.includes("https://loom.com")) {
    return {
      type: "iframe",
      src: url.replace("/share/", "/embed/"),
    };
  }

  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch?.[1]) {
    const driveUrl = new URL("https://google.com");
    driveUrl.pathname = `/file/d/${driveMatch[1]}/preview`;
    return { type: "iframe", src: driveUrl.toString() };
  }

  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch?.[1]) {
    const vimeoUrl = new URL("https://vimeo.com");
    vimeoUrl.pathname = `/video/${vimeoMatch[1]}`;
    vimeoUrl.searchParams.set("autoplay", "1");
    return { type: "iframe", src: vimeoUrl.toString() };
  }

  return { type: "iframe", src: url };
}

export function VideoDemoModal({
  open,
  onClose,
  title,
  videoUrl,
}: VideoDemoModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const source = parseVideoSource(videoUrl);

  return createPortal(
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — Video Demo`}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-2xl bg-bg-light dark:bg-surface-dark border border-black/10 dark:border-white/10 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-black/10 dark:border-white/10">
          <h3 className="text-sm sm:text-base font-medium uppercase tracking-wide truncate">
            {title}{" "}
            <span className="text-accent dark:text-accent-bright">
              • Video Demo
            </span>
          </h3>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/5 hover:text-accent dark:hover:text-accent-bright transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-black">
          {source.type === "video" ? (
            <video
              src={source.src}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain"
            />
          ) : (
            <iframe
              src={source.src}
              title={`${title} Video Demo`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
