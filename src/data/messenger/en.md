## Description:

The messenger is a digital communication tool that allows you to always be in touch. This project aims to create a convenient, intuitive application for quick access to the messages of important people in your life or business. It combines a responsive `Next.js` client with a custom `Node.js` + `Express.js` + `MongoDB` backend and real-time `WebSocket` communication.

![Welcome](/img/messenger/welcome.png)

## Features:

1\. **Interface:**

- Simple and convenient design.
- Search by name.
- Ability to write messages to other users of the application.
- Access the chat with each user.
- Display of user status (`online`/`offline`).
- `WebSocket` integration for real-time updates.
- New message counter for unread messages.
- Sound notification for incoming messages.
- Customizable appearance of the app, including:
  - Changing the sidebar color.
  - Modifying the message background color.
  - Setting a background image for the chat.
  - Personalizing the color scheme of interactive elements.

![Registration](/img/messenger/registration.png)

2\. **Add photos:**

- Each user can set their own photo, which makes it easier to search and recognize.
- Cloud storage and optimization of user avatars via `Cloudinary`.

![Login](/img/messenger/login.png)

3\. **Editing and deleting:**

- Easily edit or delete your messages in real time.

![Welcome-user](/img/messenger/welcome-user.png)

4\. **Safety:**

- Protection of personal data through `HTTPS` and password encryption using `bcrypt`.
- Session management and password recovery via `JWT` tokens.
- The ability to change user data through a special form that allows you to edit the `name`, `email` and `photo`.

![Message](/img/messenger/message.png)

5\. **Adaptive design:**

- The application is optimized for various devices such as `smartphones`, `tablets` and `desktops`. Thanks to the adaptive design, users can comfortably use the application on any screen, while maintaining convenience and functionality.

![Registration-variant](/img/messenger/registration-variant.png)

## Server Architecture & REST API:

1\. **Database (`MongoDB` & `Mongoose`):**

- `users` collection — stores user profiles, credentials, and avatar links.
- `message` collection — stores message text, sender, recipient, and metadata.
- `sessions` collection — manages active authentication sessions and refresh tokens.

2\. **Middleware & Cloud Storage:**

- Custom middleware for `JWT` user authentication, request input validation, and centralized error handling.
- Cloud avatar upload and storage using `Cloudinary`.

3\. **Authentication Routes:**

- `POST /auth/register` — registering a new user.
- `POST /auth/login` — user authorization.
- `POST /auth/logout` — logging out of the account.
- `POST /auth/refresh` — refreshing the authentication session.

4\. **Message & Notification Routes:**

- `POST /message/:toId` — sending a new message.
- `GET /message/:toId` — retrieving the message history with a user.
- `PATCH /message/:messageId` — editing an existing message.
- `DELETE /message/:messageId` — deleting a message.
- `GET /message/notifications` — retrieving the unread notifications list.
- `DELETE /message/notifications` — clearing notifications.

5\. **User Routes:**

- `POST /user/:id` — updating user profile data and avatar.
- `GET /user/all` — retrieving the list of all registered users.

![Login-variant](/img/messenger/login-variant.png)

## Stages of implementation:

1\. **Interface & API design:**

- Developing interface layouts, choosing colors and fonts, creating a convenient menu and navigation.
- Designing `MongoDB` schemas, defining REST API endpoints, and building authentication and error-handling middleware.

![Sidebar](/img/messenger/sidebar.png)

2\. **Development of functionality:**

- Implementing core client and server features: user search, sending, editing, and deleting messages.
- Displaying user status (`online`/`offline`) in real time using `WebSocket`.
- Implementing a notification system with a sound alert and unread message counter.
- Adding cloud photo uploads via `Cloudinary` and workspace appearance personalization.

![Themes](/img/messenger/themes.png)

3\. **Testing:**

- Conducting tests to ensure stable operation of the client and API across different devices.

![Modal](/img/messenger/modal.png)

4\. **Launch and support:**

- Publishing the frontend on `Vercel` and backend on `Render`, followed by updates based on user feedback.

## Advantages of using:

- Easy access to chats with important people and improved organization of personal and work contacts.
- Real-time message delivery, online status indicators, unread counters, and sound notifications via `WebSocket`.
- High scalability of the `Node.js` + `Express.js` + `MongoDB` server to support simultaneous users.
- Strong security through `HTTPS`, `bcrypt` password hashing, `JWT` sessions, and cloud storage via `Cloudinary`.
- Personalization options and adaptive layout for a comfortable experience on any device.

![Message1](/img/messenger/message-edit.png)

## Technologies used:

1. **Programming languages:**
   - `JavaScript`
   - `TypeScript`

2. **Front-End Frameworks & Libraries:**
   - `Next.js`
   - `App Router`
   - `Redux`
   - `SASS`
   - `Tailwind CSS`

3. **Back-End Frameworks & Libraries:**
   - `Node.js`
   - `Express.js`
   - `Mongoose`

4. **Databases & Cloud Storage:**
   - `MongoDB`
   - `Cloudinary`

5. **API Integration:**
   - `REST API`
   - `WebSocket`
   - `SMTP`

6. **Safety:**
   - `HTTPS`
   - `JWT`
   - `bcrypt`

7. **Other technologies:**
   - `Git`
   - `Vercel`
   - `Render`

8. **Adaptability:**
   - `CSS Media Queries`
   - `Flexbox`
   - `Grid`
   - `Tailwind CSS Utilities`

---

The project involves the creation of a full-stack real-time communication tool with a `Next.js` client and a `Node.js` + `Express.js` + `MongoDB` server. It provides secure message storage, profile management, cloud avatar uploads via `Cloudinary`, and password recovery.

With `WebSocket` integration, users experience real-time message updates, live online status visibility, and an unread message counter alongside sound notifications, making the messenger fast, scalable, and responsive.
