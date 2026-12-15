## Description:

**Watch Charm** is a modern landing page and showcase website for a collection of premium wristwatches. The site provides users with detailed information about watch models, promotional offers, and customer reviews, delivering a smooth, responsive, and visually engaging experience across all devices.

![header-hero](/img/watch-charm/header-hero.png)

## Features:

1\. **Navigation & Mobile Modal Menu:**

- Intuitive header navigation with smooth anchor scrolling (`Home`, `About Us`, `Catalog`, `Sale`, `Reviews`, `Contact Us`) and social media links.
- Responsive burger menu implemented via `React Modal` for mobile and tablet viewports.

![header](/img/watch-charm/header.png)

2\. **About Us Section:**

- Brand presentation highlighting Swiss craftsmanship and engineering with a quick-scroll button to the watch catalog.

![about-us](/img/watch-charm/about-us.png)

3\. **Watch Catalog:**

- Showcase of 6 premium watch models (`Garmin Fenix 7X Pro`, `Garmin Marq Athlete`, `Garmin Descent MK1`, `Garmin D2 Delta PX`, `Garmin Fenix 6 Pro`, `Tube Watch S42`) with model names and prices.
- Adaptive grid displaying 4 items on mobile (with a **Show more** button) and all 6 items on tablets and desktops.

![catalog](/img/watch-charm/catalog.png)

4\. **Promotional Banner ("Choose Your Story"):**

- Styled call-to-action banner with smooth scrolling directly to the contact form.

![your-story](/img/watch-charm/your-story.png)

5\. **Interactive Sale Showcase:**

- Featured offer for **MARQ® Commander (Gen 2) - Carbon Edition** with an interactive thumbnail gallery, discounted pricing (`€1500` / `€3000`), and material/feature tags.

![sale](/img/watch-charm/sale.png)

6\. **Dynamic Customer Reviews Slider:**

- Fetches real customer reviews from an external `API` via `Axios` with automatic `WebP` image support detection.
- Interactive responsive carousel powered by `Swiper` (1 slide on mobile, 2 on tablet, 3 on desktop) and toast error notifications (`React Hot Toast`).

![reviews](/img/watch-charm/reviews.png)

7\. **Contact Us Form:**

- Interactive feedback form built with `Formik` (`Name`, `Email`, `Phone`, and `Comment` fields) accompanied by lifestyle watch imagery.

![contact-us](/img/watch-charm/contact-us.png)

8\. **Footer & Adaptive Retina Graphics:**

- Complete footer with brand logo, social links, clickable phone number, physical address, navigation links, and legal policies.
- Responsive `<picture>` components (`ContentImage`) serving `WebP` and `2x Retina` assets tailored for mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) screens.

![footer](/img/watch-charm/footer.png)

## Stages of implementation:

1\. **Interface design:**

- Developing responsive layouts, selecting typography (`Gilroy`) and color schemes, and creating stylized watch cards and navigation elements.

2\. **Functionality & API integration:**

- Building interactive React components (catalog expansion, sale gallery switcher, modal menu, smooth anchor scrolling).
- Integrating `Axios` for fetching customer reviews and configuring `Swiper` carousel and `Formik` contact form.

3\. **Testing:**

- Testing the site across mobile, tablet, and desktop viewports and browsers to ensure compatibility, image optimization (`WebP`), and smooth animations.

4\. **Launch and support:**

- Building the production bundle via `Vite`, deploying the site, and updating features based on user feedback.

## Advantages of using:

- Easy access to watch models, prices, and featured sale specifications.
- Interactive product gallery and smooth single-page navigation.
- Real customer reviews loaded dynamically via `API`.
- Fast loading speeds thanks to `WebP` and responsive `Retina` image optimization.
- Responsive design for comfortable viewing across smartphones, tablets, and desktops.

## Technologies used:

1\. **Programming languages:**

- `JavaScript (ES6+)`

2\. **Frameworks and Libraries:**

- `React 18`
- `Swiper` (reviews carousel)
- `Formik` (contact form)
- `Axios` (API requests)
- `React Modal` & `React Responsive`
- `React Hot Toast` & `React Icons`
- `clsx` & `Modern Normalize`

3\. **Build Tools & Other technologies:**

- `Vite`
- `Git`

4\. **Adaptability & Styling:**

- `CSS Modules`
- `CSS Custom Properties`
- `CSS Media Queries` & `Flexbox`
- Responsive `<picture>` (`WebP` / `Retina 2x`)

---

**Watch Charm** allows users to comfortably explore a curated collection of wristwatches, inspect featured sale models through an interactive gallery, read customer reviews, and reach out via a convenient contact form. Thanks to its adaptive design and optimized `WebP` graphics, the site delivers a fast and enjoyable experience on smartphones, tablets, and desktops.
