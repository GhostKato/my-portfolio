import type { ProjectItem } from "../profile";

export const myPortfolioProject: ProjectItem = {
  slug: "my-portfolio",
  title: "My Portfolio",
  stackType: "frontend",
  projectType: "website",
  collaborationType: "individual",
  roleType: "frontend",
  isTeamLead: false,
  role: {
    en: "Front-End Developer",
    ua: "Front-End Developer",
  },
  technologies: [
    "Next.js",
    "TypeScript",
    "Tailwind",
    "HTML",
    "CSS",
    "REST API",
    "Git / GitHub",
    "Figma",
    "Affinity",
    "Vercel",
    "Zod",
    "Framer Motion",
    "Telegram Bot API",
  ],
  shortDescription: {
    en: "Personal developer portfolio with multi-criteria project filtering, localized Markdown case studies, Cmd+K palette, and Telegram contact API.",
    ua: "Персональне портфоліо розробника з багатокритеріальною фільтрацією проєктів, локалізованими Markdown-кейсами, палітрою Cmd+K та Telegram API.",
  },
  fullDescription: {
    en: "Modern developer portfolio built with Next.js App Router, React, TypeScript, and Tailwind CSS v4. Features multi-parameter project filtering, dynamic EN/UA Markdown case studies, a keyboard-driven Cmd+K command palette, dark/light themes, a footer-aware scroll-to-top button, and a Zod-validated API route delivering contact inquiries directly to Telegram.",
    ua: "Сучасне портфоліо розробника на Next.js App Router, React, TypeScript та Tailwind CSS v4. Включає багатокритеріальну фільтрацію проєктів, динамічні EN/UA кейси у форматі Markdown, командну палітру Cmd+K, темну й світлу теми, розумну кнопку прокрутки вгору та API-роут із валідацією Zod для миттєвої доставки заявок у Telegram.",
  },
  highlights: {
    en: [
      "Multi-criteria project filtering by stack, product type, format, and role with color-coded badges",
      "Dynamic localized Markdown case studies (EN/UA) and Cmd+K command palette for fast navigation",
      "Validated /api/contact route handler with Zod, HTML escaping, and real-time Telegram Bot delivery",
    ],
    ua: [
      "Багатокритеріальна фільтрація проєктів за стеком, типом продукту, форматом і роллю з кольоровими бейджами",
      "Динамічні локалізовані кейси у форматі Markdown (EN/UA) та командна палітра Cmd+K для швидкої навігації",
      "Валідований API-роут /api/contact із Zod, екрануванням HTML та миттєвою доставкою у Telegram-бот",
    ],
  },
  frontendGithubUrl: "https://github.com/GhostKato/my-portfolio",
  liveDemoUrl: "https://my-portfolio-omega-six-32.vercel.app",
  imageTitle: "/img/my-portfolio/title.png",
};
