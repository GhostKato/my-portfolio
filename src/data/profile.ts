export type Locale = "en" | "ua";

export interface ProjectItem {
  slug: string;
  title: string;
  category: "fullstack" | "frontend" | "team";
  featured: boolean;
  role: Record<Locale, string>;
  technologies: string[];
  shortDescription: Record<Locale, string>;
  fullDescription: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  githubUrl: string;
  backendGithubUrl?: string;
  liveUrl?: string;
  image: string;
}

export const PERSONAL_INFO = {
  name: {
    en: "Maksym Osadchenko",
    ua: "Максим Осадченко",
  },
  logo: {
    first: "MAKSYM",
    second: "OSADCHENKO.",
  },
  role: {
    en: "Junior Full-Stack & Front-End Developer",
    ua: "Junior Full-Stack та Front-End розробник",
  },
  location: {
    en: "Odesa, Ukraine",
    ua: "Одеса, Україна",
  },
  timezone: "Europe/Kyiv",
  phone: "+38 (097) 587 83 88",
  phoneHref: "tel:+380975878388",
  email: "osadchenko.maksym@icloud.com",
  socials: {
    github: "https://github.com/GhostKato",
    linkedin: "https://www.linkedin.com/in/maksym-osadchenko/",
    telegram: "https://t.me/ghost_kato",
  },
  cvFiles: {
    fullstack: {
      en: "/cv/Maksym_Osadchenko_Full-Stack_Developer_CV_EN.pdf",
      ua: "/cv/Maksym_Osadchenko_Full-Stack_Developer_CV_UA.pdf",
    },
    frontend: {
      en: "/cv/Maksym_Osadchenko_Front-End_Developer_CV_EN.pdf",
      ua: "/cv/Maksym_Osadchenko_Front-End_Developer_CV_UA.pdf",
    },
  },
};

export const TECH_SKILLS = [
  "HTML5 / CSS3",
  "JavaScript (ES6+)",
  "TypeScript",
  "React",
  "Next.js",
  "Vue.js",
  "React Native",
  "Redux Toolkit",
  "Pinia",
  "Tailwind CSS",
  "SASS / SCSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Firebase",
  "WebSockets",
  "REST API",
  "Git & GitHub",
  "Postman",
  "Figma",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "messenger",
    title: "Messenger",
    category: "fullstack",
    featured: true,
    role: {
      en: "Full-Stack Developer",
      ua: "Full-Stack розробник",
    },
    technologies: [
      "Next.js",
      "TypeScript",
      "Redux",
      "Tailwind CSS",
      "SASS",
      "WebSockets",
      "Node.js",
      "Express.js",
      "MongoDB",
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
    githubUrl: "https://github.com/GhostKato/messenger",
    backendGithubUrl: "https://github.com/GhostKato/server-messenger",
    liveUrl: "https://messenger-uau5.vercel.app/",
    image: "/projects/messenger/title.png",
  },
  {
    slug: "film-hub",
    title: "Film Hub",
    category: "frontend",
    featured: true,
    role: {
      en: "Front-End Developer",
      ua: "Front-End розробник",
    },
    technologies: [
      "Vue.js",
      "TypeScript",
      "Pinia",
      "Firebase",
      "TMDB API",
      "REST API",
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
    githubUrl: "https://github.com/GhostKato/film-hub",
    liveUrl: "https://film-hub-two.vercel.app/",
    image: "/projects/film-hub/title.png",
  },
  {
    slug: "fit-set",
    title: "Fit Set",
    category: "frontend",
    featured: true,
    role: {
      en: "Front-End Developer",
      ua: "Front-End розробник",
    },
    technologies: [
      "React 19",
      "TypeScript",
      "Redux Toolkit",
      "Firebase",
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
    githubUrl: "https://github.com/GhostKato/fit-set",
    liveUrl: "https://fit-set.vercel.app/",
    image: "/projects/fit-set/title.png",
  },
];

export const EXTRA_PROJECTS: ProjectItem[] = [
  {
    slug: "tasks",
    title: "Tasks Mobile App",
    category: "frontend",
    featured: true,
    role: {
      en: "Mobile Developer (React Native)",
      ua: "Mobile розробник (React Native)",
    },
    technologies: [
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "Redux Persist",
      "Firebase",
      "React Navigation",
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
    githubUrl: "https://github.com/GhostKato/tasks",
    liveUrl: "https://appetize.io/app/b_wvyzgxkztwgywd6ybo4bahagpm",
    image: "/projects/tasks/title.png",
  },
  {
    slug: "phonebook",
    title: "Cloud Phonebook",
    category: "fullstack",
    featured: true,
    role: {
      en: "Full-Stack Developer",
      ua: "Full-Stack розробник",
    },
    technologies: [
      "React",
      "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "OAuth 2.0",
      "JWT",
      "Cloudinary",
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
    githubUrl: "https://github.com/GhostKato/phonebook",
    backendGithubUrl: "https://github.com/GhostKato/server-phonebook",
    liveUrl: "https://phonebook-seven-mu.vercel.app/",
    image: "/projects/phonebook/title.png",
  },
  {
    slug: "travel-trucks",
    title: "Travel Trucks",
    category: "frontend",
    featured: false,
    role: {
      en: "Front-End Developer",
      ua: "Front-End розробник",
    },
    technologies: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Redux Persist",
      "Formik",
      "Yup",
      "Axios",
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
    githubUrl: "https://github.com/GhostKato/travel-trucks",
    liveUrl: "https://travel-trucks-one-phi.vercel.app/",
    image: "/projects/travel-trucks/title.png",
  },
  {
    slug: "task-pro",
    title: "Task Pro",
    category: "team",
    featured: true,
    role: {
      en: "Developer (Team Project)",
      ua: "Розробник (Командний проєкт)",
    },
    technologies: [
      "React",
      "JavaScript",
      "Redux",
      "React Beautiful DnD",
      "Formik",
      "Yup",
      "Axios",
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
    githubUrl: "https://github.com/MaksymOvcharenko/TaskProFrontend",
    liveUrl: "https://task-pro-frontend-iota.vercel.app",
    image: "/projects/task-pro/title.png",
  },
  {
    slug: "watch-charm",
    title: "Watch Charm",
    category: "frontend",
    featured: false,
    role: {
      en: "Front-End Developer",
      ua: "Front-End розробник",
    },
    technologies: ["React", "JavaScript", "CSS3", "Responsive Design"],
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
    githubUrl: "https://github.com/GhostKato/watch-charm",
    liveUrl: "https://watch-charm.vercel.app/",
    image: "/projects/watch-charm/title.png",
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    category: "team",
    featured: false,
    role: {
      en: "Front-End Developer (Team Project)",
      ua: "Front-End розробник (Командний проєкт)",
    },
    technologies: ["HTML5", "CSS3", "JavaScript", "Figma", "GitHub Pages"],
    shortDescription: {
      en: "Responsive developer portfolio website with auto day/night theme detection, interactive FAQ accordion, and reviews.",
      ua: "Адаптивний сайт-портфоліо з автовизначенням денної/нічної теми, інтерактивним FAQ та слайдером відгуків.",
    },
    fullDescription: {
      en: "Collaborative front-end portfolio built from Figma layouts using semantic HTML5, CSS3, and vanilla JavaScript. Features automatic day/night theme detection based on local time with manual toggle, interactive FAQ accordion, customer reviews, and validated contact form.",
      ua: "Командний фронтенд-проєкт, зверстаний за макетом Figma на семантичному HTML5, CSS3 та JavaScript. Підтримує автоматичне визначення денної/нічної теми за часом доби з ручним перемиканням, інтерактивний блок FAQ, відгуки та форму зворотного зв’язку.",
    },
    highlights: {
      en: [
        "Automatic day/night theme initialization by local time with LocalStorage persistence",
        "Interactive FAQ accordion, project gallery, and customer reviews section",
        "Pixel-accurate responsive implementation from Figma design layouts",
      ],
      ua: [
        "Автоматичний вибір денної або нічної теми за часом доби зі збереженням у LocalStorage",
        "Інтерактивний акордеон FAQ, галерея проєктів та секція відгуків клієнтів",
        "Точна адаптивна верстка за дизайн-макетами з Figma",
      ],
    },
    githubUrl: "https://github.com/GhostKato/project-group-3-js",
    liveUrl: "https://ghostkato.github.io/project-group-3-js/",
    image: "/projects/portfolio/title.png",
  },
  {
    slug: "green-harvest",
    title: "Green Harvest",
    category: "team",
    featured: false,
    role: {
      en: "Team Lead & Front-End Developer",
      ua: "Тімлід та Front-End розробник",
    },
    technologies: ["HTML5", "CSS3", "JavaScript", "Git"],
    shortDescription: {
      en: "Organic vegetables e-commerce landing page with responsive mobile/tablet navigation drawer and order feedback form.",
      ua: "E-commerce лендінг органічних овочів з адаптивним мобільним/планшетним меню та формою замовлення.",
    },
    fullDescription: {
      en: "Led a team of developers to deliver a responsive organic food landing page. Managed Git workflow and code reviews as Team Lead, built the adaptive mobile/tablet navigation menu, and contributed to Hero, How It Works, and Advertisement sections.",
      ua: "Керував командою розробників під час створення адаптивного лендінгу органічних овочів. Організував роботу з Git та код-рев’ю в ролі Team Lead, розробив мобільне/планшетне меню та брав участь у верстці секцій Hero, How It Works і Advertisement.",
    },
    highlights: {
      en: [
        "Led team workflow, code reviews, and Git branch coordination as Team Lead",
        "Developed smooth adaptive mobile & tablet navigation drawer",
        "Pixel-accurate responsive sections with retina image optimization",
      ],
      ua: [
        "Координував роботу команди, код-рев’ю та Git-гілки в ролі Team Lead",
        "Розробив адаптивне навігаційне меню для мобільних пристроїв і планшетів",
        "Адаптивна верстка з оптимізацією зображень під Retina-екрани",
      ],
    },
    githubUrl: "https://github.com/GhostKato/project-group-4-html-css",
    liveUrl: "https://ghostkato.github.io/project-group-4-html-css/",
    image: "/projects/green-harvest/title.png",
  },
];

export const ALL_PROJECTS: ProjectItem[] = [...PROJECTS, ...EXTRA_PROJECTS];
export { DICT_EN, DICT_UA, DICTIONARY } from "./dictionary";
