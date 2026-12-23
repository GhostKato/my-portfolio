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
import { myPortfolioProject } from "./my-portfolio";
import { joinMeProject } from "./join-me";
import { energyTrackerProject } from "./energy-tracker";

export type Locale = "en" | "ua";

export type ProjectType = "website" | "webapp" | "mobileapp";
export type ProjectStackType = "fullstack" | "frontend" | "backend";
export type ProjectCollaborationType = "individual" | "team";
export type ProjectRoleType = "fullstack" | "frontend" | "backend";

export interface ProjectItem {
  slug: string;
  title: string;
  projectType: ProjectType;
  stackType: ProjectStackType;
  collaborationType: ProjectCollaborationType;
  roleType: ProjectRoleType;
  isTeamLead?: boolean;
  role: Record<Locale, string>;
  technologies: string[];
  shortDescription: Record<Locale, string>;
  fullDescription: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  fullstackGithubUrl?: string;
  frontendGithubUrl?: string;
  backendGithubUrl?: string;
  liveDemoUrl?: string;
  videoDemoUrl?: string;
  imageTitle: string;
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
    ua: "Junior Full-Stack та Front-End Developer",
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
    telegram: "https://t.me/GhostKato",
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
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Vue.js",
  "Nuxt.js",
  "React Native",
  "Redux",
  "Pinia",
  "Tailwind",
  "SASS",
  "HTML",
  "CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Firebase",
  "REST API",
  "WebSockets",
  "Git / GitHub",
  "Figma",
  "Affinity",
  "Postman",
  "Vercel",
  "Render",
];

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    title: { en: "Front-End", ua: "Front-End" },
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Vue.js",
      "Nuxt.js",
      "React Native",
      "Redux",
      "Pinia",
      "Tailwind",
      "SASS",
      "HTML",
      "CSS",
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
      "REST API",
      "WebSockets",
    ],
  },
  {
    id: "tools",
    title: { en: "Tools & Workflow", ua: "Інструменти та процеси" },
    skills: [
      "Git / GitHub",
      "Figma",
      "Affinity",
      "Postman",
      "Vercel",
      "Render",
    ],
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
    level: { en: "Pre-Intermediate (A2)", ua: "Базовий (A2)" },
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
  energyTrackerProject,
  joinMeProject,
  fitSetProject,
  filmHubProject,
  tasksProject,
  messengerProject,
  phonebookProject,
  taskProProject,
  portfolioProject,
  greenHarvestProject,
  myPortfolioProject,
  watchCharmProject,
  travelTrucksProject,
];

export { DICT_EN, DICT_UA, DICTIONARY } from "./dictionary";
