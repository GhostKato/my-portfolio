import type { ProjectItem } from "../profile";

export const portfolioProject: ProjectItem = {
  slug: "portfolio",
  title: "Portfolio",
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
    "Vercel",
  ],
  shortDescription: {
    en: "Responsive developer portfolio website with auto day/night theme detection, interactive FAQ accordion, and reviews.",
    ua: "Адаптивний сайт-портфоліо з автовизначенням денної/нічної теми, інтерактивним FAQ та слайдером відгуків.",
  },
  fullDescription: {
    en: "Collaborative front-end portfolio built from Figma layouts using semantic HTML5, CSS3, and vanilla JavaScript. Features automatic day/night theme detection based on local time with manual toggle, interactive FAQ accordion, customer reviews, and validated contact form.",
    ua: "Командний фронтенд-проєкт, зверстаний за макетом Figma на семантичному HTML5, CSS3 та JavaScript. Підтримує автоматичне визначення денної/нічної теми за часом доби з ручним перемиканням, інтерактивний блок FAQ, відгуки та форму зворотного зв’язку.",
  },
  highlights: {
    en: [
      "Automatic day/night theme initialization by local time with LocalStorage persistence",
      "Interactive FAQ accordion, project gallery, and customer reviews section",
      "Pixel-accurate responsive implementation from Figma design layouts",
    ],
    ua: [
      "Автоматичний вибір денної або нічної теми за часом доби зі збереженням у LocalStorage",
      "Інтерактивний акордеон FAQ, галерея проєктів та секція відгуків клієнтів",
      "Точна адаптивна верстка за дизайн-макетами з Figma",
    ],
  },
  frontendGithubUrl: "https://github.com/GhostKato/portfolio",
  liveDemoUrl: "https://portfolio-lyart-seven-79.vercel.app",
  imageTitle: "/img/portfolio/title.png",
};
