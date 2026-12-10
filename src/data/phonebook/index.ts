import type { ProjectItem } from "../profile";

export const phonebookProject: ProjectItem = {
  slug: "phonebook",
  title: "Phonebook",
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
    "JavaScript",
    "React",
    "Redux",
    "HTML",
    "CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST API",
    "Git / GitHub",
    "Figma",
    "Affinity",
    "Postman",
    "Vercel",
    "Render",
    "Cloudinary",
    "OAuth 2.0",
    "JWT",
  ],
  shortDescription: {
    en: "Full-stack contact manager with Google OAuth 2.0, JWT auth, Cloudinary avatar storage, and custom Express REST API.",
    ua: "Full-stack менеджер контактів із входом через Google OAuth 2.0, JWT-авторизацією, фото у Cloudinary та власним REST API.",
  },
  fullDescription: {
    en: "Full-stack contact book pairing a React + Redux frontend with a scalable Node.js + Express + MongoDB REST API. Supports email & Google OAuth 2.0 login, password reset via SMTP tokens, favorite contact filtering, direct email/call actions, and cloud avatar storage via Cloudinary.",
    ua: "Full-stack телефонна книга: клієнт на React + Redux у парі з масштабованим REST API на Node.js, Express та MongoDB. Підтримує вхід через Google OAuth 2.0, скидання пароля через SMTP, обрані контакти, швидкі дзвінки/листи та зберігання аватарів у Cloudinary.",
  },
  highlights: {
    en: [
      "Complete RESTful API with JWT refresh tokens, Google OAuth 2.0, and SMTP password recovery",
      "Cloud image upload & optimization for user and contact avatars via Cloudinary",
      "Instant search, favorite contact filtering, and responsive cross-device layout",
    ],
    ua: [
      "Повноцінний REST API з оновленням JWT-токенів, Google OAuth 2.0 та відновленням пароля через SMTP",
      "Хмарне завантаження та зберігання фотографій користувачів і контактів у Cloudinary",
      "Миттєвий пошук, фільтрація обраних контактів та адаптивний дизайн для всіх пристроїв",
    ],
  },
  frontendGithubUrl: "https://github.com/GhostKato/phonebook",
  backendGithubUrl: "https://github.com/GhostKato/server-phonebook",
  liveDemoUrl: "https://phonebook-seven-mu.vercel.app",
  imageTitle: "/img/phonebook/title.png",
};
