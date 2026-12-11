import type { ProjectItem } from "../profile";

export const travelTrucksProject: ProjectItem = {
  slug: "travel-trucks",
  title: "Travel Trucks",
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
    "TypeScript",
    "Redux",
    "HTML",
    "CSS",
    "REST API",
    "Git / GitHub",
    "Figma",
    "Affinity",
    "Postman",
    "Vercel",
  ],
  shortDescription: {
    en: "Campervan & travel truck rental platform with multi-parameter filtering, vehicle reviews, favorites, and booking form.",
    ua: "Платформа оренди кемперів із багатокритеріальною фільтрацією, відгуками, списком обраного та формою бронювання.",
  },
  fullDescription: {
    en: "Modern camper rental web application built with React, TypeScript, and Redux Toolkit. Users can filter travel trucks by location, transmission, fuel type, and amenities, inspect photo galleries and user reviews, persist favorite vehicles locally, and book trips via a validated Date Picker form.",
    ua: "Вебзастосунок для пошуку та бронювання кемперів на React, TypeScript та Redux Toolkit. Дозволяє фільтрувати авто за локацією, типом палива, коробкою передач та зручностями, переглядати галерею й відгуки, зберігати обране та оформлювати бронювання з вибором дати.",
  },
  highlights: {
    en: [
      "Multi-criteria filtering by location, fuel, transmission, and onboard equipment",
      "Persistent Favorites list powered by Redux Toolkit and redux-persist",
      "Interactive booking form with React Date Picker and Formik + Yup validation",
    ],
    ua: [
      "Багатокритеріальна фільтрація кемперів за локацією, паливом, трансмісією та оснащенням",
      "Збереження обраних автомобілів між сесіями через Redux Toolkit та redux-persist",
      "Інтерактивна форма бронювання з календарем та валідацією через Formik + Yup",
    ],
  },
  frontendGithubUrl: "https://github.com/GhostKato/travel-trucks",
  liveDemoUrl: "https://travel-trucks-one-phi.vercel.app",
  imageTitle: "/img/travel-trucks/title.png",
};
