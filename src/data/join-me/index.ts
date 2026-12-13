import type { ProjectItem } from "../profile";

export const joinMeProject: ProjectItem = {
  slug: "join-me",
  title: "Join Me",
  stackType: "fullstack",
  projectType: "webapp",
  collaborationType: "individual",
  roleType: "fullstack",
  isTeamLead: false,
  role: {
    en: "Full-Stack Developer",
    ua: "Full-Stack Developer",
  },
  technologies: [
    "Nuxt.js",
    "TypeScript",
    "Tailwind",
    "HTML",
    "CSS",
    "Node.js",
    "Firebase",
    "REST API",
    "Git / GitHub",
    "Figma",
    "Affinity",
    "Vercel",
    "Nodemailer",
  ],
  shortDescription: {
    en: "Passwordless city companion board for finding friends and local activities with real-time filtering, protected email relay, and one-click token deletion.",
    ua: "Дошка оголошень без реєстрації для пошуку компанії та спільного дозвілля з миттєвою фільтрацією, захищеною поштовою пересилкою та видаленням за токеном.",
  },
  fullDescription: {
    en: "Passwordless full-stack web application built with Nuxt 4, Vue 3, TypeScript, and Tailwind CSS. Allows users to browse local ads, filter by city, category, and keywords, save favorites in LocalStorage, and publish posts with an interactive live card preview. Protects authors' privacy via split public/private Firebase Firestore collections, a server-side Nodemailer email relay, and one-time cryptographic deletion links.",
    ua: "Full-stack вебзастосунок без реєстрації на Nuxt 4, Vue 3, TypeScript та Tailwind CSS. Дозволяє шукати компанію за містом, категорією та ключовими словами, зберігати обране в LocalStorage і публікувати оголошення з інтерактивним прев'ю в реальному часі. Приватність авторів захищена розділенням публічної та приватної баз Firebase Firestore, серверним поштовим релеєм через Nodemailer та одноразовими криптографічними посиланнями для видалення.",
  },
  highlights: {
    en: [
      "Zero-friction passwordless flow with one-time cryptographic deletion tokens (node:crypto)",
      "Protected server-side email relay (Nodemailer) and split Firebase Firestore security architecture",
      "Real-time multi-criteria filtering, interactive live ad preview, and LocalStorage favorites",
    ],
    ua: [
      "Робота без реєстрації та паролів з одноразовими криптографічними токенами для видалення (node:crypto)",
      "Захищена серверна пересилка листів (Nodemailer) та розділення публічних і приватних даних у Firebase Firestore",
      "Миттєва фільтрація за містом і категоріями, інтерактивне прев'ю картки та збереження обраного в LocalStorage",
    ],
  },
  fullstackGithubUrl: "https://github.com/GhostKato/join-me",
  liveDemoUrl: "https://join-me-weld.vercel.app/",
  imageTitle: "/img/join-me/title.png",
};
