import type { ProjectItem } from "../profile";

export const messengerProject: ProjectItem = {
  slug: "messenger",
  title: "Messenger",
  stackType: "fullstack",
  projectType: "webapp",
  collaborationType: "individual",
  roleType: "fullstack",
  isTeamLead: false,
  role: {
    en: "Full-Stack Developer",
    ua: "Full-Stack розробник",
  },
  technologies: [
    "TypeScript",
    "Next.js",
    "Redux",
    "Tailwind",
    "SASS",
    "HTML",
    "CSS",
    "Node.js",
    "JavaScript",
    "Express.js",
    "MongoDB",
    "REST API",
    "WebSockets",
    "Git / GitHub",
    "Postman",
    "Vercel",
    "Render",
    "Cloudinary",
  ],
  shortDescription: {
    en: "Real-time messaging platform with WebSockets, live online status, unread counters, sound alerts, and custom UI themes.",
    ua: "Платформа для спілкування в реальному часі з WebSockets, онлайн-статусами, лічильником непрочитаних та кастомізацією тем.",
  },
  fullDescription: {
    en: "End-to-end real-time chat platform built with Next.js App Router and TypeScript on the frontend, paired with a custom Node.js + Express + MongoDB backend. Features WebSocket live message updates, online/offline presence, unread counters, audio notifications, Cloudinary avatar uploads, and deep workspace theme personalization.",
    ua: "Повноцінний месенджер реального часу: фронтенд на Next.js App Router та TypeScript у зв’язці з власним бекендом на Node.js, Express та MongoDB. Підтримує миттєву доставку повідомлень через WebSockets, онлайн-статуси, звукові сповіщення, завантаження фото через Cloudinary та гнучке налаштування кольорів і фону чату.",
  },
  highlights: {
    en: [
      "Real-time bidirectional messaging, live online status & unread counters via WebSockets",
      "Custom REST API on Node.js, Express & MongoDB with bcrypt password hashing and JWT sessions",
      "Rich UI personalization: custom sidebar colors, chat backgrounds, and sound alerts",
    ],
    ua: [
      "Двосторонній обмін повідомленнями, онлайн-статуси та лічильник непрочитаних через WebSockets",
      "Власний REST API на Node.js, Express та MongoDB із шифруванням паролів bcrypt і JWT-сесіями",
      "Глибока персоналізація інтерфейсу: вибір кольору панелі, фону чату та звукових сповіщень",
    ],
  },
  frontendGithubUrl: "https://github.com/GhostKato/messenger",
  backendGithubUrl: "https://github.com/GhostKato/server-messenger",
  liveDemoUrl: "https://messenger-uau5.vercel.app",
  imageTitle: "/img/messenger/title.png",
};
