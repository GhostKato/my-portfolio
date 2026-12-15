## Description:

**Travel Trucks** is a convenient web application for searching, filtering, and renting campers (travel trucks).  
The project is designed to help users quickly and easily find vehicles with the desired equipment and specifications to plan comfortable road trips.

![Home Page](/img/travel-trucks/home.png)

## Key Features:

1\. **Catalog & Filtering:**

- Browse campers with incremental **Load More** pagination (6 items per step) and a smooth **Scroll to Top** button.
- Filter campers by **Location** (city), **Vehicle equipment** (`AC`, `TV`, `Bathroom`, `Kitchen`, `Microwave`, `Radio`, `Refrigerator`, `Water`, `Gas`), and **Vehicle type** (`Van`, `Fully Integrated`, `Alcove`) via a desktop sidebar or mobile filter modal.

![Catalog Page](/img/travel-trucks/catalog.png)

2\. **Truck Details & Photo Gallery:**

- Dedicated vehicle page displaying full photo gallery, price per day, rating, location, description, and favorite toggle button.

![Truck Details Page](/img/travel-trucks/details.png)

3\. **Vehicle Features & Specifications:**

- Nested **Features** tab showcasing available onboard equipment badges and technical details (`Form`, `Length`, `Width`, `Height`, `Tank`, `Consumption`).

![Features](/img/travel-trucks/features.png)

4\. **User Reviews & Ratings:**

- Nested **Reviews** tab displaying customer feedback with reviewer avatars and fractional star ratings.

![Reviews](/img/travel-trucks/reviews.png)

5\. **Booking Form:**

- Interactive reservation form with `Name`, `Email`, `Booking date` (via `React Date Picker`), and `Comment` fields.
- Real-time client-side validation using `Formik` + `Yup` and an automatic booking confirmation modal.

![Booking Form](/img/travel-trucks/form.png)

6\. **Favorite Trucks:**

- Save preferred campers to a dedicated Favourites page, persisted locally across sessions using `redux-persist`.

![Favorite Page](/img/travel-trucks/favorite.png)

7\. **Responsive Design & UX:**

- Adaptive layout optimized for `mobile devices`, `tablets`, and `desktops` with a custom 3D animated cube loader.

## Development Stages:

1\. **Interface Design:**

- Style selection, responsive layout creation, and `UX/UI` planning with custom SVG sprite icons.

2\. **Functionality Development:**

- Implementation of multi-criteria filters, pagination, detail tabs (`Features` & `Reviews`), and validated booking forms.
- Setting up `Redux Toolkit` state management with `redux-persist` for favorites.

3\. **API Integration:**

- Using `Axios` (`MockAPI` backend) for fetching the camper catalog and individual vehicle details.

4\. **Testing:**

- Checking responsiveness, form validation, and filtering logic across mobile, tablet, and desktop viewports.

5\. **Launch and Support:**

- Production build with `Vite`, project release, bug fixes, and feature improvements.

## Benefits:

- Fast and convenient camper search with location, equipment, and vehicle type filters.
- Detailed technical specifications, photo galleries, and verified user reviews.
- Easy booking with date selection and instant confirmation modal.
- Persistent favorite trucks list for quick access.
- Mobile-friendly experience thanks to responsive design and adaptive filter modal.

## Technologies Used:

1\. **Programming Languages:**

- `TypeScript`
- `JavaScript`

2\. **Frameworks and Libraries:**

- `React 19`
- `React Router DOM v7`
- `Redux Toolkit` + `redux-persist`
- `Formik` + `Yup`
- `React Date Picker`
- `React Icons` & `React Responsive`
- `clsx` & `Modern Normalize`
- `Axios`

3\. **Build Tools & Styling:**

- `Vite`
- `CSS Modules` & `CSS Custom Properties` (responsive design)
- `Git`

---

**Travel Trucks** offers a comprehensive platform for searching, filtering, and booking campers with detailed information on each vehicle’s features and user reviews. Users can easily find trucks matching their preferences, save favorites for quick access, and submit bookings through an intuitive form across any device.
