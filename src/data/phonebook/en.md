## Description:

The phonebook is a digital tool for storing contact information, allowing you to organize phone numbers, email addresses and other important data about contacts. This project aims to create a convenient, intuitive application for quick access to information about important people in your life or business. It pairs a responsive `React` + `Redux` client with a custom `Node.js` + `Express.js` + `MongoDB` REST API.

![Phonebook](/img/phonebook/home.png)

## Features:

1\. **Interface:**

- Simple and convenient design.
- Search by name.
- Ability to add new contacts with a minimum number of steps.
- Display detailed information about each contact (`name`, `phone number`, `email`, `photo`).
- Direct email sending and phone call actions from contact cards.

![header](/img/phonebook/header.png)

2\. **Contact Categories:**

- Ability to add contacts to your favorite list and filter them for quick access.

![favourite](/img/phonebook/favourite.png)

3\. **Add photos:**

- Each contact and user profile can be accompanied by a photo, which facilitates search and recognition.
- Cloud upload, optimization, and storage of photos via `Cloudinary`.

![add-contact](/img/phonebook/add-contact.png)

4\. **Editing and deleting:**

- Easily edit or delete contact information as needed.

![update-contact](/img/phonebook/update-contact.png)

5\. **Safety:**

- Protection of personal data through `HTTPS`, password encryption using `bcrypt`, and `JWT` session management.
- Password recovery via `SMTP` email and `JWT` reset tokens.
- The ability to change user data through a special form that allows you to edit the `name`, `email` and `photo`.

![security](/img/phonebook/security.png)

6\. **Adaptive design:**

- The application is optimized for various devices such as `smartphones`, `tablets` and `desktops`. Thanks to the adaptive design, users can comfortably use the application on any screen, while maintaining convenience and functionality.

7\. **Authorization through Google:**

- Users can log in to the app via `Google` (`OAuth 2.0`), which facilitates the authorization and registration process. This saves time because you do not need to create a new account manually.

## Server Architecture & REST API:

1\. **Database (`MongoDB` & `Mongoose`):**

- `users` collection — stores user profiles, credentials, and avatar links.
- `contacts` collection — stores contact names, phone numbers, emails, categories, favorite flags, and photos.
- `sessions` collection — manages active authentication sessions and refresh tokens.

2\. **Middleware & Cloud Storage:**

- Custom middleware for `JWT` user authentication, request input validation, and centralized error handling.
- Cloud storage for user and contact photos using `Cloudinary`.

3\. **Authentication & Password Recovery Routes:**

- `POST /auth/register` — registering a new user.
- `POST /auth/login` — user authorization.
- `POST /auth/logout` — logging out of the account.
- `POST /auth/refresh` — refreshing the authentication session.
- `POST /auth/send-reset-email` — sending an email with a `JWT` password reset link via `SMTP`.
- `POST /auth/reset-pwd` — setting a new user password.

4\. **Contact Routes:**

- `POST /contacts` — adding a new contact.
- `GET /contacts` — retrieving the contact list and filtering by favorites.
- `PATCH /contacts/:id` — updating contact data and photo.
- `DELETE /contacts/:id` — deleting a contact.

5\. **User & Mail Routes:**

- `POST /user/:id` — updating user profile data and avatar.
- `POST /user/send-message` — sending an email message to a contact via `SMTP`.

## Stages of implementation:

1\. **Interface & API design:**

- Developing interface layouts, choosing colors and fonts, creating a convenient menu and navigation.
- Designing `MongoDB` schemas, defining REST API endpoints, and building authentication and error-handling middleware.

![design](/img/phonebook/design.png)

2\. **Development of functionality:**

- Implementing core client and server features: adding, editing, filtering, and deleting contacts, searching, making calls, and sending emails.
- Integrating `Google` `OAuth 2.0` login, `JWT` password recovery, and `Cloudinary` photo uploads.

![send-message](/img/phonebook/send-message.png)

3\. **Testing:**

- Conducting tests to ensure stable operation of the client and API on different devices.

![register](/img/phonebook/register.png)

4\. **Launch and support:**

- Publishing the frontend on `Vercel` and backend on `Render`, followed by updates to improve functionality based on user feedback.

![reset-password](/img/phonebook/reset-password.png)

## Advantages of using:

- Easy access to information about important people and companies.
- Improved organization of personal and work contacts with instant search and favorite filtering.
- High scalability of the `Node.js` + `Express.js` + `MongoDB` server to handle large contact libraries and simultaneous users.
- Strong security through `HTTPS`, `bcrypt` password hashing, `JWT` sessions, `Google` `OAuth 2.0`, and `Cloudinary` cloud storage.
- Ability to respond quickly thanks to direct call/email actions and a user-friendly interface.

## Technologies used:

1. **Programming languages:**
   - `JavaScript`

2. **Front-End Frameworks & Libraries:**
   - `React`
   - `React Router`
   - `Redux`

3. **Back-End Frameworks & Libraries:**
   - `Node.js`
   - `Express.js`
   - `Mongoose`

4. **Databases & Cloud Storage:**
   - `MongoDB`
   - `Cloudinary`

5. **API Integration:**
   - `REST API`
   - `SMTP`

6. **Safety:**
   - `OAuth 2.0`
   - `JWT`
   - `HTTPS`
   - `bcrypt`

7. **Other technologies:**
   - `Git`
   - `Vercel`
   - `Render`

8. **Adaptability:**
   - `CSS Media Queries`
   - `Flexbox`

---

The project involves the creation of a full-stack contact management tool with a `React` + `Redux` client and a `Node.js` + `Express.js` + `MongoDB` REST API. It provides secure contact storage, favorite filtering, cloud photo uploads via `Cloudinary`, `SMTP` email messaging, and password recovery. The application ensures high security through encryption, `JWT` tokens, and authorization via `Google`, as well as adaptive design for various devices.
