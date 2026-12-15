# Individual project: My Portfolio

## Description:

**Maksym Osadchenko Portfolio** is a modern personal developer portfolio website built with `Next.js 16` and `TypeScript`. The platform showcases full-stack, front-end, and mobile engineering projects with multi-criteria filtering, interactive case studies, a command palette (`Cmd+K`), bilingual support (`EN`/`UA`), and direct `Telegram` contact integration.

## Features:

1. **Header & Navigation:**
   - Sticky glassmorphism header with smooth section navigation (`Summary`, `Skills`, `Projects`, `Experience`, `Contacts`).
   - Quick search & actions button (`Cmd+K` / `Ctrl+K`), instant language switcher (`EN`/`UA`), dark/light theme toggle, and `Let's talk` CTA button.
   - Adaptive mobile drawer menu for smartphones and tablets.

![Header](./public/img/my-portfolio/header.png)

2. **Hero Section:**
   - Engineering status badge (`Open to work • Remote (Odesa, Ukraine)`), animated headline, and role summary.
   - Direct `CV` downloads (`CV Full-Stack` and `CV Front-End` in `EN`/`UA`), `View Projects` button, and social links (`GitHub`, `LinkedIn`, `Telegram`).
   - Key experience statistics cards and an infinite dual-row tech-stack marquee.

![Hero](./public/img/my-portfolio/hero.png)

3. **About Me (Summary):**
   - Engineering biography highlighting full-stack & front-end development craft alongside 5+ years of network & telecom engineering background.
   - Location indicator and live real-time clock synchronized with Odesa (`Europe/Kyiv`) timezone.

![About](./public/img/my-portfolio/about.png)

4. **My Skills:**
   - Categorized technical skills matrix (`Front-End`, `Back-End & Databases`, `Tools & Workflow`).
   - Dedicated blocks for spoken languages with proficiency levels and soft skills.

![Skills](./public/img/my-portfolio/skills.png)

5. **My Projects:**
   - Interactive multi-criteria filtering by `Stack` (`Front + Back`, `Front`), `Product` (`Website`, `Web App`, `Mobile App`), `Format` (`Individual`, `Team`), and `My Role` (`Full-Stack`, `Front-End`, `Team Lead`) with state persistence in `sessionStorage` and a one-click reset button.
   - Incremental **Show more / Show less** pagination (4 projects per step).
   - Project cards displaying preview images, color-coded badges, role labels, technology tags, `Case Study` link, `GitHub` (`Full-Stack`, `Front-End`, `Back-End`), built-in `Video Demo` modal player, and `Live Demo` buttons.

![Projects](./public/img/my-portfolio/projects.png)

6. **Project Details (`/projects/[slug]`):**
   - Dynamic case study pages rendering localized `Markdown` documentation (`en.md` / `ua.md`) via `react-markdown` and `remark-gfm`.
   - Displays full project architecture, REST API routes, screenshots, feature breakdowns, and direct repository/video/live demo links.

![Project-details](./public/img/my-portfolio/project-details.png)

7. **Experience & Education:**
   - Structured timeline cards for work experience, key responsibilities, achievements, and technical education.

![Experience](./public/img/my-portfolio/experience.png)

8. **Let's Work Together (Contacts):**
   - Direct contact cards (`Phone`, `Email` with one-click copy and toast notification, `Location`).
   - Quick message templates (`Job Offer`, `Project Inquiry`, `Just Say Hi`) to speed up outreach.
   - Validated contact form (`Zod`) connected to a custom `/api/contact` route handler that sanitizes HTML input and delivers messages directly to a personal `Telegram` bot.

![Contact](./public/img/my-portfolio/contact.png)

9. **Command Palette (`Cmd+K`) & UX Utilities:**
   - Keyboard-driven command palette (`Cmd+K` / `Ctrl+K`) for instant navigation to any project case study, copying email, downloading CVs, and switching theme or language.
   - Smart `ScrollToTopButton` (`Framer Motion`) that appears on scroll and automatically adjusts its position above the footer.

![Command-palette](./public/img/my-portfolio/command-palette.png)

## Color coding:

- **Project Stack Badges:**
  - Blue — `Front + Back` (`Full-Stack`)
  - Emerald — `Front` (`Front-End`)
  - Amber/Brown — `Back` (`Back-End`)
- **Product Type Badges:**
  - Lime — `Web App`
  - Rose — `Mobile App`
  - Zinc — `Website`
- **Collaboration Format Badges:**
  - Cyan — `Team`
  - Purple — `Individual`

## Stages of implementation:

1. **Interface & Design System:**
   - Designed a high-contrast dark and light theme system using `Tailwind CSS v4` custom semantic tokens and `next-themes`.
   - Configured `Inter` and `Anton` typography via `next/font/google` with full Latin and Cyrillic support.

2. **Functionality Development:**
   - Built modular sections, responsive mobile drawer navigation, and multi-parameter project filtering with `sessionStorage` persistence.
   - Implemented bilingual `EN`/`UA` localization with `localStorage` persistence and dynamic `Markdown` case study loading.
   - Developed the `Cmd+K` command palette (`cmdk`), universal `VideoDemoModal` player (YouTube, Vimeo, Loom, Google Drive, MP4), and footer-aware `ScrollToTopButton` (`Framer Motion`).
   - Created the `/api/contact` serverless endpoint with `Zod` schema validation, HTML escaping, and `Telegram Bot API` integration.

3. **Testing:**
   - Verified TypeScript strict type checking (`tsc --noEmit`), responsive layouts across mobile, tablet, and desktop viewports, theme switching, and live Telegram message delivery.

4. **Launch and support:**
   - Deployed on `Vercel` with environment variables configured for production Telegram notifications.

## Advantages of using:

- Fast, intuitive presentation of full-stack, front-end, and mobile projects with detailed technical case studies.
- Multi-criteria filtering allowing recruiters and clients to quickly find relevant projects by stack, role, or format.
- Instant communication via quick templates and real-time `Telegram` bot delivery without leaving the page.
- Full `EN`/`UA` localization and dark/light theme support tailored for comfortable viewing on any device.

## Technologies used:

1. **Programming languages:**
   - `TypeScript`
   - `JavaScript`

2. **Frameworks and Libraries:**
   - `Next.js 16` (`App Router`)
   - `React 19`
   - `Tailwind CSS v4`
   - `Framer Motion`
   - `cmdk`
   - `react-markdown` & `remark-gfm`
   - `next-themes`
   - `Lucide Icons`
   - `Sonner`

3. **Validation & API Integration:**
   - `Zod v4`
   - `Next.js Route Handlers` (`REST API`)
   - `Telegram Bot API`

4. **Safety:**
   - `HTTPS`
   - Server-side input validation (`Zod`) & `HTML` escaping
   - Environment variables isolation (`.env.local`)

5. **Other technologies:**
   - `Git` & `GitHub`
   - `Vercel`
   - `LocalStorage` & `SessionStorage` for theme, language, and filter persistence

6. **Adaptability:**
   - `Tailwind CSS` responsive breakpoints
   - `Flexbox`
   - `CSS Grid`
   - `Container Queries` (`@container`)

---

**Maksym Osadchenko Portfolio** provides a fast, structured, and interactive showcase of web and mobile development projects. It combines detailed technical case studies, flexible project filtering, bilingual localization, and direct Telegram communication across all devices.
