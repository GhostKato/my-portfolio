import type { ProjectItem } from "../profile";

export const fitSetProject: ProjectItem = {
  slug: "fit-set",
  title: "Fit Set",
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
    "React",
    "TypeScript",
    "Redux",
    "HTML",
    "CSS",
    "Firebase",
    "REST API",
    "Git / GitHub",
    "Figma",
    "Affinity",
    "Postman",
    "Vercel",
    "Web Audio API",
    "Media Session API",
  ],
  shortDescription: {
    en: "All-in-one workout & nutrition planner with manual/auto timer modes, synthesized Web Audio cues, and built-in music player.",
    ua: "Універсальний планувальник тренувань і харчування з ручним/авто-таймером, звуками Web Audio API та вбудованим плеєром.",
  },
  fullDescription: {
    en: "Comprehensive fitness and nutrition workspace built with React 19, TypeScript, Redux Toolkit, and Firebase. Features a dual-mode workout state machine (Manual & hands-free Automatic timers), synthesized Web Audio API sound alerts, daily date-scoped meal planning, time-based auto day/night theme engine, and a persistent audio player with online radio & local folder playback.",
    ua: "Комплексний фітнес-простір на React 19, TypeScript, Redux Toolkit та Firebase. Включає два режими тренувань (ручний та повністю автоматичний цикл підходів і відпочинку), синтезовані сигнали Web Audio API, щоденний планувальник харчування, авто-тему за часом доби та вбудований аудіоплеєр з онлайн-радіо.",
  },
  highlights: {
    en: [
      "Dual-mode Workout Timer state machine with Web Audio API synthesized countdown cues",
      "Persistent audio player supporting 8 online radio streams, local files & OS Media Session controls",
      "Automatic time-based Light/Dark theme switching (07:00–20:00) and multi-language support (EN/UA/RU)",
    ],
    ua: [
      "Два режими таймера тренувань (Manual та Automatic) зі звуковими підказками через Web Audio API",
      "Вбудований плеєр з 8 онлайн-радіостанціями, вибором локальних треків та підтримкою Media Session API",
      "Автоматичне перемикання денної/нічної теми за часом доби (07:00–20:00) та мультимовність (EN/UA/RU)",
    ],
  },
  frontendGithubUrl: "https://github.com/GhostKato/fit-set",
  liveDemoUrl: "https://fit-set.vercel.app",
  imageTitle: "/img/fit-set/title.png",
};
