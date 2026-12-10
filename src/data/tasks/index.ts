import type { ProjectItem } from "../profile";

export const tasksProject: ProjectItem = {
  slug: "tasks",
  title: "Tasks",
  stackType: "frontend",
  projectType: "mobileapp",
  collaborationType: "individual",
  roleType: "frontend",
  isTeamLead: false,
  role: {
    en: "Mobile Developer",
    ua: "Mobile Developer",
  },
  technologies: [
    "TypeScript",
    "React Native",
    "Redux",
    "HTML",
    "CSS",
    "Firebase",
    "REST API",
    "Git / GitHub",
    "Figma",
    "Affinity",
    "Postman",
  ],
  shortDescription: {
    en: "Cross-platform mobile task manager with customizable home widgets, priority/deadline filters, and Firebase sync.",
    ua: "Мобільний застосунок для управління завданнями з налаштовуваними віджетами, фільтрами та синхронізацією у Firebase.",
  },
  fullDescription: {
    en: "Mobile personal productivity application built with React Native, TypeScript, and Redux Toolkit. Users can create categorized tasks with priorities and deadlines, customize home screen category widgets via a Drawer menu, switch between dark/light themes and EN/UA languages, and sync data securely via Firebase.",
    ua: "Мобільний застосунок для планування завдань на React Native, TypeScript та Redux Toolkit. Дозволяє створювати завдання з пріоритетами й дедлайнами, виводити потрібні категорії у віджети на головний екран через Drawer-меню, змінювати тему й мову та синхронізувати дані у Firebase.",
  },
  highlights: {
    en: [
      "Customizable home screen widgets and multi-criteria filtering by category, priority, and deadline",
      "Firebase Authentication & Realtime Database sync with automatic session recovery",
      "Persistent Light/Dark themes and EN/UA localization powered by Redux Persist",
    ],
    ua: [
      "Налаштовувані віджети головного екрана та фільтрація за категорією, пріоритетом і дедлайном",
      "Синхронізація даних через Firebase Authentication та Realtime Database з автовідновленням сесії",
      "Збереження темної/світлої теми та мови (EN/UA) локально через Redux Persist",
    ],
  },
  frontendGithubUrl: "https://github.com/GhostKato/tasks",
  liveDemoUrl: "https://appetize.io/app/b_wvyzgxkztwgywd6ybo4bahagpm",
  videoDemoUrl: "https://youtu.be/r7Qv2aw3nQ0",
  imageTitle: "/img/tasks/title.png",
};
