import type { ProjectItem } from "../profile";

export const greenHarvestProject: ProjectItem = {
  slug: "green-harvest",
  title: "Green Harvest",
  stackType: "frontend",
  projectType: "website",
  collaborationType: "team",
  roleType: "frontend",
  isTeamLead: true,
  role: {
    en: "Team Lead & Front-End Developer",
    ua: "Team Lead & Front-End Developer",
  },
  technologies: [
    "Teamwork",
    "JavaScript",
    "HTML",
    "CSS",
    "Git / GitHub",
    "Figma",
    "Affinity",
  ],
  shortDescription: {
    en: "Organic vegetables e-commerce landing page with responsive mobile/tablet navigation drawer and order feedback form.",
    ua: "E-commerce лендінг органічних овочів з адаптивним мобільним/планшетним меню та формою замовлення.",
  },
  fullDescription: {
    en: "Led a team of developers to deliver a responsive organic food landing page. Managed Git workflow and code reviews as Team Lead, built the adaptive mobile/tablet navigation menu, and contributed to Hero, How It Works, and Advertisement sections.",
    ua: "Керував командою розробників під час створення адаптивного лендінгу органічних овочів. Організував роботу з Git та код-рев’ю в ролі Team Lead, розробив мобільне/планшетне меню та брав участь у верстці секцій Hero, How It Works і Advertisement.",
  },
  highlights: {
    en: [
      "Led team workflow, code reviews, and Git branch coordination as Team Lead",
      "Developed smooth adaptive mobile & tablet navigation drawer",
      "Pixel-accurate responsive sections with retina image optimization",
    ],
    ua: [
      "Координував роботу команди, код-рев’ю та Git-гілки в ролі Team Lead",
      "Розробив адаптивне навігаційне меню для мобільних пристроїв і планшетів",
      "Адаптивна верстка з оптимізацією зображень під Retina-екрани",
    ],
  },
  frontendGithubUrl: "https://github.com/GhostKato/project-group-4-html-css",
  liveDemoUrl: "https://ghostkato.github.io/project-group-4-html-css",
  imageTitle: "/img/green-harvest/title.png",
};
