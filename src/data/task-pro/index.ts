import type { ProjectItem } from "../profile";

export const taskProProject: ProjectItem = {
  slug: "task-pro",
  title: "Task Pro",
  stackType: "fullstack",
  projectType: "webapp",
  collaborationType: "team",
  roleType: "frontend",
  isTeamLead: false,
  role: {
    en: "Front-End Developer",
    ua: "Front-End Developer",
  },
  technologies: [
    "Teamwork",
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
  ],
  shortDescription: {
    en: "Collaborative Kanban task manager with drag-and-drop cards, board backgrounds, deadlines, and Google auth.",
    ua: "Командний Kanban таск-менеджер із drag-and-drop картками, кастомними фонами дощок, дедлайнами та Google-авторизацією.",
  },
  fullDescription: {
    en: "Collaborative Kanban task planner built with React and Redux. Supports Google authentication, custom board icons and backgrounds, drag-and-drop task cards across columns, priority filtering, deadline tracking, and UI theme switching.",
    ua: "Командний планувальник завдань у стилі Kanban на React та Redux. Підтримує авторизацію через Google, вибір іконок і фонів для кожної дошки, перетягування карток між колонками (drag-and-drop), фільтрацію за пріоритетами та контроль дедлайнів.",
  },
  highlights: {
    en: [
      "Architected and configured global Redux state for boards, columns, cards, and priority filters",
      "Smooth drag-and-drop task organization powered by react-beautiful-dnd",
      "Google OAuth integration, custom board wallpapers, and persistent UI themes",
    ],
    ua: [
      "Спроєктував та налаштував глобальний Redux-стор для дощок, колонок, карток і фільтрів",
      "Зручне перетягування завдань між колонками на базі react-beautiful-dnd",
      "Інтеграція Google-авторизації, кастомні шпалери для дощок та збереження тем інтерфейсу",
    ],
  },
  frontendGithubUrl: "https://github.com/MaksymOvcharenko/TaskProFrontend",
  backendGithubUrl: "https://github.com/BilousPM/task-manager-backend",
  liveDemoUrl: "https://task-pro-frontend-iota.vercel.app",
  imageTitle: "/img/task-pro/title.png",
};
