import type { ProjectItem } from "../profile";

export const filmHubProject: ProjectItem = {
  slug: "film-hub",
  title: "Film Hub",
  stackType: "frontend",
  projectType: "webapp",
  collaborationType: "individual",
  roleType: "frontend",
  isTeamLead: false,
  role: {
    en: "Front-End Developer",
    ua: "Front-End Developer",
  },
  technologies: [
    "Vue.js",
    "TypeScript",
    "Pinia",
    "HTML",
    "CSS",
    "Firebase",
    "REST API",
    "Git / GitHub",
    "Figma",
    "Affinity",
    "Postman",
    "Vercel",
    "TMDB API",
  ],
  shortDescription: {
    en: "Interactive movie & TV discovery platform with TMDB API, cloud watchlists, trailers, and built-in real-time friend chat.",
    ua: "Інтерактивна платформа для пошуку фільмів і серіалів із TMDB API, хмарними списками, трейлерами та вбудованим чатом друзів.",
  },
  fullDescription: {
    en: "Feature-rich movie and TV series discovery platform built with Vue.js, Pinia, and TypeScript. Integrates TMDB API with multi-language UI & trailer audio switching, Firebase Authentication & Firestore cloud sync for Favorites and Watch Later lists, plus a real-time direct/group chat with typing indicators and friend recommendations.",
    ua: "Багатофункціональна платформа для пошуку фільмів та серіалів на Vue.js, Pinia та TypeScript. Інтегрована з TMDB API з перемиканням мови інтерфейсу й аудіо трейлерів, хмарною синхронізацією списків через Firebase, а також вбудованим чатом реального часу для рекомендацій друзям.",
  },
  highlights: {
    en: [
      "Advanced filtering by media type, genre, rating, and release year with color-coded badges",
      "Hybrid storage: LocalStorage for guests and seamless Firebase Firestore sync for registered users",
      "Built-in real-time direct & group chat with typing indicators, read receipts, and media sharing",
    ],
    ua: [
      "Гнучка фільтрація за типом, жанром, рейтингом і роком виходу з кольоровим кодуванням",
      "Гібридне збереження: LocalStorage для гостей та хмарна синхронізація у Firebase для користувачів",
      "Вбудований чат реального часу з індикаторами набору тексту, статусом прочитання та рекомендаціями",
    ],
  },
  frontendGithubUrl: "https://github.com/GhostKato/film-hub",
  liveDemoUrl: "https://film-hub-two.vercel.app",
  imageTitle: "/img/film-hub/title.png",
};
