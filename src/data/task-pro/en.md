## Description:

**Task Pro** is a collaborative full-stack Kanban task planning web application that helps users organize their work and manage time effectively. It pairs a responsive `React 18` + `Redux Toolkit` client with a custom `Node.js` + `Express.js` + `MongoDB` REST API, featuring `Google OAuth 2.0` authorization, drag-and-drop task cards, board customization, 3 UI themes (`Light`, `Dark`, `Violet`), priority filtering, and `Swagger` API documentation.

![welcome](/img/task-pro/welcome.png)

## Features:

1\. **Registration & Google OAuth:**

- User account registration with `Formik` and `Yup` validation (`Joi` validation and `bcrypt` password hashing on the server), password visibility toggle, and instant sign-up via `Google` (`@react-oauth/google`).

![registration](/img/task-pro/registration.png)

2\. **Login & Persistent Sessions:**

- Secure login flow with `Bearer` token authentication, `MongoDB` sessions, automatic user session restoration on reload (`GET /user/current`), and `Google OAuth 2.0` token verification.

![login](/img/task-pro/login.png)

3\. **Sidebar, Board Personalization & Themes:**

- Responsive collapsible sidebar (`SideBar`) for creating, editing, switching, and deleting boards, plus user profile editing (`name`, `email`, `password`, and `avatar` upload via `Multer` + `Cloudinary`).
- Customize each board with a title, **8 SVG icons**, and **15 responsive backgrounds** (`Cloudinary` mobile/tablet/desktop wallpapers).
- Switch between **3 interface themes** (`Light`, `Dark`, `Violet`) persisted in the user profile (`PATCH /user/theme`).

![side-bar](/img/task-pro/side-bar.png)

4\. **Dynamic Kanban Board & Drag-and-Drop:**

- Create, edit, and delete task columns and cards within an interactive horizontal workspace.
- Assign card titles, descriptions, deadlines (`React DatePicker`), and **4 priority levels** (`Without priority`, `Low`, `Medium`, `High`) with visual deadline bell indicators.
- Move cards smoothly between columns via **drag-and-drop** (`react-beautiful-dnd`) or a quick column-transfer menu (`PATCH /cards/replace/:cardId`).

![board](/img/task-pro/board.png)

5\. **Priority Filtering:**

- Filter task cards across all board columns by color-coded priority (`Without priority`, `Low`, `Medium`, `High`) or reset with **Show all**.

![filters](/img/task-pro/filters.png)

6\. **Quick Support ("Need Help"):**

- Built-in support modal form (`NeedHelpForm`) with `Formik` & `Yup` validation that delivers user inquiries directly to support email via `Brevo API` (`Handlebars`).

![need-help](/img/task-pro/need-help.png)

## Color coding:

- **Task Card Priorities:**
  - Green (`#bedbb0`) — `High` priority
  - Pink (`#e09cb5`) — `Medium` priority
  - Blue (`#8fa1d0`) — `Low` priority
  - Gray (`#656565`) — `Without priority`

## Server Architecture & REST API:

1\. **Database (`MongoDB` & `Mongoose`):**

- `users` collection — stores user profiles (`name`, `email`, hashed `password`, `avatarUrl`, `theme`).
- `boards` collection — stores board titles, icons, backgrounds, and owner references.
- `columns` collection — stores board columns linked via `boardId`.
- `cards` collection — stores task titles, descriptions, deadlines, priorities, and `columnId` references.
- `session` collection — manages active `Bearer` authentication tokens and expiration timestamps.

2\. **Middleware, Documentation & Cloud Storage:**

- Custom middleware for `Bearer` token authentication, `MongoDB` `ObjectId` validation (`isValidId`), `Joi` request body validation, `Multer` file uploads (`Cloudinary`), and centralized error handling.
- Interactive `OpenAPI 3.1` documentation served via `Swagger UI` (`/api-docs`) and `ReDoc`.

3\. **Authentication Routes:**

- `POST /auth/register` — registering a new user.
- `POST /auth/login` — user login and session creation.
- `POST /auth/verify-oauth` — verifying `Google OAuth 2.0` ID token and signing in.
- `POST /auth/logout` — ending the user session.

4\. **User & Support Routes:**

- `GET /user/current` — retrieving current user profile along with all boards, columns, and cards.
- `PATCH /user/profile` — updating profile details and uploading user avatar (`Cloudinary`).
- `PATCH /user/theme` — updating the user's preferred UI theme (`light`, `dark`, `violet`).
- `DELETE /user/delete-user` — deleting user account.
- `POST /support/send-message` — sending support feedback email via `Handlebars` + `Brevo API`.

5\. **Boards, Columns & Cards Routes:**

- `GET /boards` & `POST /boards` — retrieving all user boards and creating a new board.
- `GET /boards/:boardId`, `PATCH /boards/:boardId`, `DELETE /boards/:boardId` — getting board structure with columns/cards, updating board settings, or cascading delete of board, columns, and cards.
- `POST /columns/:boardId`, `PATCH /columns/:columnId`, `DELETE /columns/:columnId` — creating, renaming, or deleting a column with its cards.
- `POST /cards/:columnId`, `PATCH /cards/:cardId`, `DELETE /cards/:cardId` — creating, editing, or deleting task cards.
- `PATCH /cards/replace/:cardId` — moving a card to another column.

## Stages of implementation:

1\. **Interface & API Design:**

- Developing responsive client layouts based on `Figma` prototypes alongside `Mongoose` schemas, `Swagger` (`OpenAPI 3.1`) specs, and REST API endpoints.

2\. **Development of Functionality:**

- Implementing `Redux Toolkit` state management (`redux-persist`), `react-beautiful-dnd` drag-and-drop, and `Formik` + `Yup` validation on the client.
- Building server authentication, `Google OAuth 2.0`, cascading CRUD operations, transactional support emails via `Brevo API`, and `Cloudinary` media storage.

3\. **Testing:**

- Validating API endpoints via `Postman` and `Swagger UI`, and verifying responsive client behavior across mobile (`375px`), tablet (`768px`), and desktop (`1440px`) viewports.

4\. **Launch and Support:**

- Deploying the frontend on `Vercel` and backend on `Render`, followed by updates based on user feedback.

## Advantages of using:

- Complete Kanban workflow with boards, columns, drag-and-drop cards, color-coded priorities, and deadline tracking.
- Flexible personalization with 3 themes (`Light`, `Dark`, `Violet`), 8 board icons, and 15 responsive backgrounds.
- Fast onboarding with `Google OAuth 2.0` and built-in customer support email integration.
- Scalable `Node.js` + `Express.js` + `MongoDB` backend documented with `Swagger` and secured with `Bearer` tokens and `bcrypt`.

## Technologies used:

1\. **Programming languages:**

- `JavaScript (ES6+)`

2\. **Front-End Frameworks & Libraries:**

- `React 18`
- `Redux Toolkit` & `redux-persist`
- `React Router DOM v6`
- `Formik` & `Yup`
- `react-beautiful-dnd`
- `@react-oauth/google`
- `Material UI`, `Styled Components`, `React DatePicker`, `React Toastify`, `Axios`, `Vite`

3\. **Back-End Frameworks & Libraries:**

- `Node.js`
- `Express.js`
- `Mongoose`
- `Joi` (validation)
- `Multer` (file uploads)
- `Brevo API` & `Handlebars` (HTML emails)
- `Swagger UI Express` & `ReDoc` (`OpenAPI 3.1`)

4\. **Databases & Cloud Storage:**

- `MongoDB`
- `Cloudinary`

5\. **API & Safety:**

- `REST API`
- `Google OAuth 2.0` (`google-auth-library`)
- `JWT` & `Bearer` Token Sessions
- `bcrypt` & `HTTPS`

6\. **Other technologies & Deployment:**

- `Git` & `GitHub`
- `Postman`
- `Vercel` (Frontend) & `Render` (Backend)

7\. **Adaptability:**

- `CSS Modules`
- `Styled Components`
- `CSS Media Queries` & `Flexbox`

---

**Task Pro** is a full-stack Kanban task management platform combining a `React 18` + `Redux Toolkit` client with a `Node.js` + `Express.js` + `MongoDB` server. Thanks to flexible board customization, 3 color themes, drag-and-drop interaction, `Google OAuth 2.0`, and `Cloudinary` storage, it provides a fast and reliable workflow across all devices.
