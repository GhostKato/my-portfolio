import { fitSetProject } from "./projects/fit-set";
import { filmHubProject } from "./projects/film-hub";
import { messengerProject } from "./projects/messenger";
import { tasksProject } from "./projects/tasks";
import { taskProProject } from "./projects/task-pro";
import { phonebookProject } from "./projects/phonebook";
import { travelTrucksProject } from "./projects/travel-trucks";
import { portfolioProject } from "./projects/portfolio";
import { watchCharmProject } from "./projects/watch-charm";
import { greenHarvestProject } from "./projects/green-harvest";

export type Locale = "en" | "ua";

export interface ProjectItem {
  slug: string;
  title: string;
  category: "fullstack" | "frontend" | "team";
  featured: boolean;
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
