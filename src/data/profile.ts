import { fitSetProject } from "./fit-set";
import { filmHubProject } from "./film-hub";
import { messengerProject } from "./messenger";
import { tasksProject } from "./tasks";
import { taskProProject } from "./task-pro";
import { phonebookProject } from "./phonebook";
import { travelTrucksProject } from "./travel-trucks";
import { portfolioProject } from "./portfolio";
import { watchCharmProject } from "./watch-charm";
import { greenHarvestProject } from "./green-harvest";

export type Locale = "en" | "ua";

export type ProjectCategory =
  "fullstack" | "frontend" | "individual" | "team" | "team-lead";

export interface ProjectItem {
  slug: string;
  title: string;
  categories: ProjectCategory[];
  role: Record<Locale, string>;
  technologies: string[];
  shortDescription: Record<Locale, string>;
  fullDescription: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  githubUrl: string;
  backendGithubUrl?: string;
  liveUrl?: string;
  image: string;
}

export const PERSONAL_INFO = {
  name: {
    en: "Maksym Osadchenko",
    ua: "Максим Осадченко",
  },
  logo: {
    first: "MAKSYM",
    second: "OSADCHENKO.",
  },
  role: {
    en: "Junior Full-Stack & Front-End Developer",
    ua: "Junior Full-Stack та Front-End розробник",
  },
  location: {
    en: "Odesa, Ukraine",
    ua: "Одеса, Україна",
  },
  timezone: "Europe/Kyiv",
  phone: "+38 (097) 587 83 88",
  phoneHref: "tel:+380975878388",
  email: "osadchenko.maksym@icloud.com",
  socials: {
    github: "https://github.com/GhostKato",
    linkedin: "https://www.linkedin.com/in/maksym-osadchenko",
    telegram: "https://t.me/ghost_kato",
  },
  cvFiles: {
    fullstack: {
      en: "/cv/Maksym_Osadchenko_Full-Stack_Developer_CV_EN.pdf",
      ua: "/cv/Maksym_Osadchenko_Full-Stack_Developer_CV_UA.pdf",
    },
    frontend: {
      en: "/cv/Maksym_Osadchenko_Front-End_Developer_CV_EN.pdf",
      ua: "/cv/Maksym_Osadchenko_Front-End_Developer_CV_UA.pdf",
    },
  },
};

export const TECH_SKILLS = [
  "HTML5 / CSS3",
  "JavaScript (ES6+)",
  "TypeScript",
  "React",
  "Next.js",
  "Vue.js",
  "React Native",
  "Redux Toolkit",
  "Pinia",
  "Tailwind CSS",
  "SASS / SCSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Firebase",
  "WebSockets",
  "REST API",
  "Git & GitHub",
  "Postman",
  "Figma",
];

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    title: { en: "Front-End", ua: "Front-End" },
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Vue.js",
      "React Native",
      "Redux Toolkit",
      "Pinia",
      "Tailwind CSS",
      "SASS / SCSS",
    ],
  },
  {
    id: "backend",
    title: { en: "Back-End & Databases", ua: "Back-End та бази даних" },
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "WebSockets",
      "REST API",
    ],
  },
  {
    id: "tools",
    title: { en: "Tools & Workflow", ua: "Інструменти та процеси" },
    skills: ["Git & GitHub", "Postman", "Figma", "Vercel"],
  },
];

export const SOFT_SKILLS = {
  en: ["Teamwork", "Critical thinking", "Willingness to learn", "Adaptability"],
  ua: [
    "Командна робота",
    "Критичне мислення",
    "Бажання навчатися",
    "Адаптивність",
  ],
};

export const LANGUAGES = [
  {
    name: { en: "English", ua: "Англійська" },
    level: { en: "Elementary (A2)", ua: "Початковий (A2)" },
  },
  {
    name: { en: "Ukrainian", ua: "Українська" },
    level: { en: "Native", ua: "Рідна" },
  },
  {
    name: { en: "Russian", ua: "Російська" },
    level: { en: "Native", ua: "Рідна" },
  },
] as const;

export const ALL_PROJECTS: ProjectItem[] = [
  fitSetProject,
  filmHubProject,
  messengerProject,
  tasksProject,
  taskProProject,
  phonebookProject,
  travelTrucksProject,
  portfolioProject,
  watchCharmProject,
  greenHarvestProject,
];

export { DICT_EN, DICT_UA, DICTIONARY } from "./dictionary";
