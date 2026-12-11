import type { ProjectItem } from "../profile";

export const watchCharmProject: ProjectItem = {
  slug: "watch-charm",
  title: "Watch Charm",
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
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Git / GitHub",
    "Figma",
    "Affinity",
    "Vercel",
  ],
  shortDescription: {
    en: "Stylish wristwatch showcase & e-commerce catalog with dynamic filtering, smooth hover animations, and adaptive layout.",
    ua: "Стильний каталог наручних годинників із динамічним контентом, плавними анімаціями та адаптивною версткою.",
  },
  fullDescription: {
    en: "Modern wristwatch showcase web application built with React. Features dynamic catalog rendering without page reloads, detailed watch model specifications, special sale sections, customer reviews, and smooth interactive transitions across mobile, tablet, and desktop screens.",
    ua: "Сучасний вебкаталог наручних годинників на React. Забезпечує швидке динамічне відображення моделей без перезавантаження сторінки, детальний опис характеристик, акційні пропозиції, відгуки покупців та плавні анімації на всіх типах екранів.",
  },
  highlights: {
    en: [
      "Fast client-side catalog rendering with React components",
      "Smooth hover transitions and clean product presentation cards",
      "Fully responsive layout tested across mobile, tablet, and desktop viewports",
    ],
    ua: [
      "Швидке динамічне відображення каталогу товарів на компонентах React",
      "Плавні анімації наведення та акцентована подача карток годинників",
      "Повністю адаптивна верстка для смартфонів, планшетів та десктопів",
    ],
  },
  frontendGithubUrl: "https://github.com/GhostKato/watch-charm",
  liveDemoUrl: "https://watch-charm.vercel.app",
  imageTitle: "/img/watch-charm/title.png",
};
