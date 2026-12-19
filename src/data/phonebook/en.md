## Description:

**Phonebook** is a full-stack web application for storing, organizing, and managing personal and business contact information. It pairs a responsive `React` + `Redux Toolkit` client with a custom `Node.js` + `Express.js` + `MongoDB` REST API, featuring `Google OAuth 2.0` authorization, `JWT` password recovery via email, favorite contact filtering, one-click calls/emails, and cloud photo storage via `Cloudinary`.

![Phonebook](/img/phonebook/home.png)

## Features:

1\. **Interface & Navigation:**

- Simple and convenient dark-themed design with intuitive navigation (`Home`, `Contacts`, `Favourites`, and user profile controls).
- Quick keyboard shortcuts (`A` to open the add contact form, `Esc` to close active forms and modals).

![Header](/img/phonebook/header.png)

2\. **Contact List & Real-Time Search:**

- Display detailed information about each contact (name, phone number, contact type, email, and photo).
- Real-time search by contact name (automatically appears when the list exceeds 5 contacts).

![Contacts](/img/phonebook/contacts.png)

3\. **Contact Categories & Favourites:**

- Organize contacts by type (`Personal`, `Work`, `Home`).
- Ability to add contacts to your favourites list and filter them (`GET /contacts?isFavourite=true`) for quick access on a dedicated page.

![Favourites](/img/phonebook/favourites.png)

4\. **Add Photos & Cloud Storage:**

- Each contact can be accompanied by a photo (with live image preview before uploading or a default avatar), uploaded via `Multer` and stored in `Cloudinary`.

![Add contact](/img/phonebook/add-contact.png)

5\. **Editing & Deleting:**

- Easily edit contact details, update photos, or delete contacts in real time.

![Update contact](/img/phonebook/update-contact.png)

6\. **Quick Communication:**

- Initiate one-click phone calls directly from the contact card.
- Send formatted HTML email messages (`Handlebars` + `Brevo API`) to contacts right from the application via a built-in modal form.

![Send message](/img/phonebook/send-message.png)

7\. **Authentication, Google OAuth & Profile Management:**

- Full user registration and login flow with `Formik` & `Yup` validation, `bcrypt` password hashing, and dual-token `JWT` cookie sessions.
- Quick sign-up and login via `Google` (`OAuth 2.0`).

![Login](/img/phonebook/login.png)
![Register](/img/phonebook/register.png)

- Password recovery system via time-limited `JWT` reset tokens sent to the user's email.

![Reset password](/img/phonebook/reset-password.png)

- Ability to update user profile data (`name`, `email`, `password`, and `photo`) via a dedicated modal form.

![Update user](/img/phonebook/update-user.png)

8\. **Adaptive Design:**

- Optimized for various devices such as `smartphones`, `tablets`, and `desktops` (`320px`, `768px`, `1280px+`).

## Server Architecture & REST API:

1\. **Database (`MongoDB` & `Mongoose`):**

- `users` collection — stores user profiles, credentials, and avatar links.
- `contacts` collection — stores contact names, phone numbers (`+380XXXXXXXXX`), emails, types (`work`, `home`, `personal`), favorite flags, and photos.
- `sessions` collection — manages active authentication sessions (`15-minute` access tokens and `30-day` refresh tokens in `httpOnly` cookies).

2\. **Middleware & Cloud Storage:**

- Custom middleware for session authentication, `MongoDB` `ObjectId` validation, `Joi` request body validation, and centralized error handling.
- Multipart file upload handling (`Multer`) with cloud image hosting via `Cloudinary`.

3\. **Authentication & Password Recovery Routes:**

- `POST /auth/register` — registering a new user.
- `POST /auth/login` — user authorization.
- `POST /auth/refresh` — refreshing the authentication session.
- `POST /auth/logout` — logging out of the account.
- `GET /auth/get-oauth-url` — generating the `Google OAuth 2.0` authorization link.
- `POST /auth/confirm-oauth` — authenticating or registering via `Google` authorization code.
- `POST /auth/send-reset-email` — sending a password reset email with a `JWT` link.
- `POST /auth/reset-pwd` — resetting the user password with a valid token.

4\. **Contacts Routes:**

- `GET /contacts` — retrieving the user's contact list (with optional `?isFavourite` filtering).
- `POST /contacts` — creating a new contact with optional photo upload.
- `PATCH /contacts/:contactId` — updating contact details or photo.
- `DELETE /contacts/:contactId` — deleting a contact.

5\. **User & Email Routes:**

- `PATCH /user/:userId` — updating user profile data and avatar.
- `POST /user/send-message` — sending a formatted HTML email message via `Brevo API`.

## Stages of implementation:

1\. **Interface & API Design:**

- Developing responsive client layouts, choosing colors and fonts, and designing `MongoDB` schemas and RESTful API endpoints.

2\. **Development of Functionality:**

- Implementing client state management (`Redux Toolkit`), form validation (`Formik` & `Yup`), and contact CRUD operations.
- Building server authentication, `Google OAuth 2.0`, transactional email delivery (`Brevo API` + `Handlebars`), and `Cloudinary` media uploads.

3\. **Testing:**

- Testing API endpoints via `Postman` and verifying responsive client behavior across mobile, tablet, and desktop devices.

4\. **Launch and Support:**

- Deploying the frontend on `Vercel` and backend on `Render`, followed by updates based on user feedback.

## Advantages of using:

- Easy access to personal, work, and home contacts with instant search and favorite filtering.
- Fast onboarding with `Google OAuth 2.0` and secure password recovery via email.
- Quick communication thanks to one-click calls and built-in `Brevo API` email messaging.
- High scalability and security of the `Node.js` + `Express.js` + `MongoDB` server with `Cloudinary` photo storage.

## Technologies used:

1\. **Programming languages:**

- `JavaScript (ES6+)`

2\. **Front-End Frameworks & Libraries:**

- `React 18`
- `React Router`
- `Redux Toolkit`
- `Formik` & `Yup`
- `Axios`
- `Vite`

3\. **Back-End Frameworks & Libraries:**

- `Node.js`
- `Express.js`
- `Mongoose`
- `Joi` (validation)
- `Multer` (file uploads)
- `Brevo API` & `Handlebars` (HTML emails)

4\. **Databases & Cloud Storage:**

- `MongoDB`
- `Cloudinary`

5\. **API & Safety:**

- `REST API`
- `Google OAuth 2.0` (`google-auth-library`)
- `JWT` & `httpOnly` Cookies
- `bcrypt` & `HTTPS`

6\. **Other technologies & Deployment:**

- `Git` & `GitHub`
- `Postman`
- `Vercel` (Frontend) & `Render` (Backend)

7\. **Adaptability:**

- `CSS Modules`
- `CSS Media Queries`
- `Flexbox`

---

The project involves the creation of a full-stack contact management platform combining a `React` + `Redux Toolkit` client with a `Node.js` + `Express.js` + `MongoDB` server. It provides secure `Google OAuth 2.0` and `JWT` authentication, email password recovery, cloud photo storage via `Cloudinary`, favorite filtering, and responsive cross-device design.
