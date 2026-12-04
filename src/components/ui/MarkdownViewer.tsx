"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownViewerProps {
  content: string;
  fallbackAlt?: string;
}

export function MarkdownViewer({
  content,
  fallbackAlt = "Project preview",
}: MarkdownViewerProps) {
  return (
    <article className="space-y-4 font-normal leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide mt-10 mb-4 text-accent dark:text-accent-bright">
              {children}
            </h2>
          ),
          h2: ({ children }) => (
            <h3 className="text-xl sm:text-2xl font-medium uppercase mt-8 mb-3 text-accent dark:text-accent-bright">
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
            <code className="px-1.5 py-0.5 rounded bg-surface-light dark:bg-surface-dark font-mono text-xs sm:text-sm text-accent dark:text-accent-bright">
              {children}
            </code>
          ),
          pre: ({ children }) => (
            <pre className="p-4 rounded-xl bg-surface-light dark:bg-surface-dark overflow-x-auto text-xs sm:text-sm font-mono my-4">
              {children}
            </pre>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="text-accent dark:text-accent-bright underline hover:opacity-80"
            >
              {children}
            </a>
          ),
          img: ({ src, alt }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt || fallbackAlt}
              className="w-full rounded-2xl border border-black/10 dark:border-white/10 shadow-lg my-6"
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
