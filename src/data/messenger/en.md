## Description:

**Messenger** is a real-time digital communication web application that allows you to always stay in touch. It pairs a responsive `Next.js 15` + `React 19` + `TypeScript` client with a custom `Node.js` + `Express.js` + `MongoDB` server and bidirectional `Socket.IO` (`WebSocket`) communication for instant messaging, live online statuses, unread notifications, and deep UI customization.

![Welcome](/img/messenger/welcome.png)

## Features:

1\. **Welcome Screen & Video Slider:**

- Interactive welcome page with an auto-playing video carousel (`Slider`) and quick navigation to registration or login.
- Personalized greeting screen with user avatar and automatic 3-second countdown redirect to chats after signing in.

![Welcome-user](/img/messenger/welcome-user.png)

2\. **User Registration:**

- Account creation form with email, display name, and password fields (`bcrypt` password hashing on the server).

![Registration](/img/messenger/registration.png)

- Real-time client-side form validation powered by `Formik` and `Yup`.

![Registration-variant](/img/messenger/registration-variant.png)

3\. **User Login & Session Persistence:**

- Secure sign-in form with dual-token `MongoDB` sessions (`15-minute` access token + `30-day` refresh token in `httpOnly` cookies) and automatic token refresh.

![Login](/img/messenger/login.png)

- Instant validation feedback for credentials before submission.

![Login-variant](/img/messenger/login-variant.png)

4\. **Contacts Sidebar & Real-Time Status:**

- Searchable user list with instant filtering by name.
- Live `online` / `offline` status indicators updated in real time via `Socket.IO` (`WebSocket`).
- Unread message counters per contact and audio notification alerts (`/sounds/message.mp3`) for incoming messages.

![Sidebar](/img/messenger/sidebar.png)

5\. **Customizable Themes & Appearance:**

- Personalize the interface in real time with settings saved in `localStorage`:
  - **Main / Sidebar color:** `Midnight Blue`, `Storm Gray`, `Zest Orange`, `Garnet Red`.
  - **Message color:** `Purple`, `Green`, `Yellow`, `Blue`.
  - **Interaction color:** `Pulse Red`, `Astral Purple`, `Lightning Yellow`, `Velocity Green`.
  - **Chat wallpaper:** 4 selectable background images.

![Themes](/img/messenger/themes.png)

6\. **Profile Management & Photo Upload:**

- Update user profile details (`name`, `email`, `password`) and upload a custom avatar with live image preview via a modal form (`Multer` + `Cloudinary` storage).

![Modal](/img/messenger/modal.png)

7\. **Real-Time Messaging:**

- Instant message delivery and live updates synchronized via `Socket.IO` (`newMessage`, `addNotification`).

![Message](/img/messenger/message.png)

8\. **Editing & Deleting Messages:**

- Inline message editing (`updateMessage`) and deletion (`deleteMessage`) controls with instant real-time updates for both users.

![Message edit](/img/messenger/message-edit.png)

9\. **Adaptive Design:**

- Responsive mobile-first layout (`ScreenSizeProvider` + CSS Grid + Tailwind CSS) that seamlessly switches between single-pane mobile navigation and split-screen tablet/desktop chat views.

## Server Architecture & REST API:

1\. **Database (`MongoDB` & `Mongoose`):**

- `users` collection — stores user profiles, credentials, avatar links, and `online`/`offline` statuses.
- `messages` collection — stores message text, sender (`fromId`), recipient (`toId`), and timestamps.
- `notifications` collection — tracks unread message notifications (`messageId`, `fromId`, `toId`).
- `sessions` collection — manages active authentication sessions (`accessToken`, `refreshToken`, expiration timestamps).

2\. **WebSocket Events (`Socket.IO`) & Middleware:**

- Real-time event broadcasting (`register`, `disconnect`, `updateUserStatus`, `newMessage`, `updateMessage`, `deleteMessage`, `addNotification`, `deleteNotification`).
- Custom middleware for session authentication, `Joi` request body validation, `Multer` multipart file uploads (`Cloudinary`), and centralized error handling.

3\. **Authentication Routes:**

- `POST /auth/register` — registering a new user.
- `POST /auth/login` — user authorization and online status broadcast.
- `POST /auth/refresh` — refreshing the authentication session via `refreshToken` cookies.
- `POST /auth/logout` — logging out, clearing cookies, and setting status to `offline`.

4\. **Message & Notification Routes:**

- `GET /message/:toId` — retrieving the conversation history with a specific user.
- `POST /message/:toId` — sending a new message and creating an unread notification.
- `PATCH /message/:messageId` — editing an existing message in real time.
- `DELETE /message/:messageId` — deleting a message and its associated notifications.
- `GET /message/notifications` — retrieving unread notifications.
- `DELETE /message/notifications` — clearing selected notifications.

5\. **User Routes:**

- `GET /user/all` — retrieving the sorted list of registered users.
- `PATCH /user/:userId` — updating user profile data and avatar (`Cloudinary`).

## Stages of implementation:

1\. **Interface & API Design:**

- Developing responsive layouts for welcome, authentication, sidebar, and chat pages alongside a dynamic CSS custom property theme engine (`SASS` + `Tailwind CSS`).
- Designing `MongoDB` schemas, REST API endpoints, and `Socket.IO` real-time event handlers.

2\. **Development of Functionality:**

- Implementing client state management (`Redux Toolkit`), `Formik` + `Yup` validation, sound alerts, and theme personalization.
- Building server authentication, `Joi` validation, `WebSocket` presence/messaging sync, and `Cloudinary` avatar uploads.

3\. **Testing:**

- Testing REST endpoints via `Postman` and verifying cross-device `WebSocket` synchronization across mobile, tablet, and desktop viewports.

4\. **Launch and Support:**

- Deploying the `Next.js` frontend on `Vercel` and `Node.js` backend on `Render`, followed by updates based on user feedback.

## Advantages of using:

- Instant real-time messaging, live `online`/`offline` presence, and unread counters with sound alerts via `Socket.IO`.
- Deep visual personalization with selectable color themes and chat wallpapers.
- Easy message editing and deletion in real time, plus profile management with `Cloudinary` avatar uploads.
- High scalability and security of the `Node.js` + `Express.js` + `MongoDB` server with `httpOnly` cookie sessions and `bcrypt` hashing.

## Technologies used:

1\. **Programming languages:**

- `TypeScript`
- `JavaScript (ES6+)`

2\. **Front-End Frameworks & Libraries:**

- `Next.js 15` (`App Router`)
- `React 19`
- `Redux Toolkit` & `React Redux`
- `Socket.IO Client`
- `Formik` & `Yup`
- `Axios`
- `Tailwind CSS` & `SASS / SCSS`

3\. **Back-End Frameworks & Libraries:**

- `Node.js`
- `Express.js`
- `Socket.IO`
- `Mongoose`
- `Joi` (validation)
- `Multer` (file uploads)

4\. **Databases & Cloud Storage:**

- `MongoDB`
- `Cloudinary`

5\. **API & Safety:**

- `WebSocket` & `REST API`
- `JWT` & `httpOnly` Cookies
- `bcrypt` & `HTTPS`

6\. **Other technologies & Deployment:**

- `Git` & `GitHub`
- `Postman`
- `LocalStorage` (theme persistence)
- `Vercel` (Frontend) & `Render` (Backend)

7\. **Adaptability:**

- `CSS Media Queries`
- `CSS Grid` & `Flexbox`
- `Tailwind CSS Utilities`

---

The project involves the creation of a full-stack real-time communication tool combining a `Next.js 15` client with a `Node.js` + `Express.js` + `MongoDB` server. It provides instant `Socket.IO` messaging, live online status tracking, unread notifications with sound alerts, `Cloudinary` avatar storage, and flexible visual customization across all devices.
