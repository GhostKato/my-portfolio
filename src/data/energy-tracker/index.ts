import type { ProjectItem } from "../profile";

export const energyTrackerProject: ProjectItem = {
  slug: "energy-tracker",
  title: "Energy Tracker",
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
    "Postman",
    "Vercel",
    "Nitro",
    "Telegram Bot API",
    "Cron Jobs",
  ],
  shortDescription: {
    en: "Real-time power outage schedule tracker (DTEK Odesa) with Today/Tomorrow view, interactive crosshair grid, and two-way Telegram bot sync.",
    ua: "Трекер графіків відключень світла (ДТЕК Одеса) з перемиканням Сьогодні/Завтра, інтерактивним перехрестям у таблиці та синхронізацією з Telegram-ботом.",
  },
  fullDescription: {
    en: "Full-stack power outage monitoring web app and Telegram bot ecosystem built with Nuxt 4, Vue 3, TypeScript, and Tailwind CSS. Features resilient DTEK schedule parsing with server-side caching, Today and Tomorrow schedule switching, interactive crosshair table guide lines, scheduled day/night theme automation, trilingual UI (EN/UA/RU), and passwordless two-way synchronization with a Telegram bot via Cloud Firestore for spam-free schedule alerts with quiet hours.",
    ua: "Full-stack вебзастосунок та екосистема Telegram-бота для моніторингу графіків відключень світла на Nuxt 4, Vue 3, TypeScript і Tailwind CSS. Поєднує відмовостійкий парсинг даних ДТЕК із серверним кешуванням, перемикання графіків на Сьогодні та Завтра, інтерактивні напрямні лінії в таблиці, автоматичну зміну денної й нічної тем за розкладом, тримовний інтерфейс (EN/UA/RU) та двосторонню синхронізацію з Telegram-ботом через Cloud Firestore для сповіщень без спаму з тихими годинами.",
  },
  highlights: {
    en: [
      "Today & Tomorrow schedule selector with real-time status badges, merged outage intervals, and interactive crosshair table guide lines",
      "Passwordless two-way synchronization between the web app and Telegram bot via Cloud Firestore with multi-group inline keyboards (/groups, /lang)",
      "Smart diff-based cron alerts triggered only on real schedule updates with built-in night quiet hours (00:00–08:00) and scheduled auto dark mode",
    ],
    ua: [
      "Перемикач графіків на Сьогодні та Завтра зі статусом у реальному часі, згрупованими інтервалами відключень та інтерактивним перехрестям у таблиці",
      "Безпарольна двостороння синхронізація між сайтом і Telegram-ботом через Cloud Firestore з інлайн-клавіатурами мультивибору груп (/groups, /lang)",
      "Розумна розсилка сповіщень лише при реальних змінах графіка з нічними тихими годинами (00:00–08:00) та автозміною нічної теми за часом",
    ],
  },
  fullstackGithubUrl: "https://github.com/GhostKato/energy-tracker",
  liveDemoUrl: "https://energy-tracker-three.vercel.app",
  imageTitle: "/img/energy-tracker/title.png",
};
