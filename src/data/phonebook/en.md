## Description:

The Phonebook is a digital tool for storing contact information, allowing you to organize phone numbers, email addresses, and other important data about contacts. This project aims to create a convenient, intuitive application for quick access to information about important people in your life or business.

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
- Ability to add contacts to your favourites list for quick access on a dedicated page.

![Favourites](/img/phonebook/favourites.png)

4\. **Add photos:**

- Each contact can be accompanied by a photo (with live image preview before uploading or a default avatar), which facilitates search and recognition.

![Add contact](/img/phonebook/add-contact.png)

5\. **Editing and deleting:**

- Easily edit contact details, update photos, or delete contacts as needed.

![Update contact](/img/phonebook/update-contact.png)

6\. **Quick Communication:**

- Initiate one-click phone calls directly from the contact card.
- Send email messages to contacts right from the application via a built-in modal form.

![Send message](/img/phonebook/send-message.png)

7\. **Authentication, Safety & Profile Management:**

- Protection of personal data through encryption, JWT authentication, and password-protected access.
- Full user registration and login flow with form validation (`Formik` & `Yup`).

![Login](/img/phonebook/login.png)
![Register](/img/phonebook/register.png)

- Password recovery system via email reset link.

![Reset password](/img/phonebook/reset-password.png)

- Ability to update user profile data (name, email, password, and photo) via a dedicated modal form.

![Update user](/img/phonebook/update-user.png)

8\. **Adaptive design:**

- The application is optimized for various devices such as smartphones, tablets, and desktops (`320px`, `768px`, `1280px+`). Thanks to the adaptive design, users can comfortably use the application on any screen while maintaining convenience and functionality.

9\. **Authorization through Google:**

- Users can log in to the app via `Google` (`OAuth 2.0`), which facilitates the authorization and registration process. This saves time because you do not need to create a new account manually.

## Stages of implementation:

1\. **Interface design:**

- Developing interface layouts, choosing colors and fonts, creating a convenient menu and navigation.

2\. **Development of functionality:**

- Implement core features such as adding, editing, and deleting contacts, real-time search, making one-click calls, and sending email messages.

3\. **Testing:**

- Conducting tests and form validation to ensure stable operation of the application on different devices.

4\. **Launch and support:**

- Publish the application and continue updating functionality based on user feedback.

## Advantages of using:

- Easy access to information about important people and companies.
- Improved organization of personal, work, and home contacts.
- Save time searching for information.
- Ability to respond quickly thanks to one-click calls, built-in email messaging, and a user-friendly interface.

## Technologies used:

1\. **Programming languages:**

- `JavaScript`

2\. **Frameworks and Libraries:**

- `React`
- `React Router`
- `Redux Toolkit`
- `Formik` & `Yup`
- `Vite`

3\. **Databases:**

- `MongoDB`

4\. **API Integration:**

- `Axios`
- `SMTP`

5\. **Safety:**

- `OAuth 2.0`
- `JWT`
- `HTTPS`
- `bcrypt`

6\. **Other technologies:**

- `Git`
- `Cloudinary`

7\. **Adaptability:**

- `CSS Modules`
- `CSS Media Queries`
- `Flexbox`

---

The project involves the creation of a convenient and secure tool for storing contacts with the ability to add photos, edit, and quickly access your favourite contacts. The application provides high security through encryption and authorization through `Google`, as well as adaptive design for various devices. The project includes the stages of developing the interface, functionality, testing, and support.
