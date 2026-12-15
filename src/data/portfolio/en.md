## Description:

**Portfolio** is a modern developer portfolio website that demonstrates skills, experience, and implemented projects. The site features a stylish, responsive design, smooth scroll animations, dynamic API integrations, and interactive features such as a feedback form, automatic/manual `day` and `night` theme switching, an FAQ accordion, and a customer reviews slider.

![header-hero](/img/portfolio/header-hero.png)

## Features:

1\. **Header & Theme Switcher:**

- Minimalistic navigation bar with smooth anchor scrolling (`About me`, `Projects`, `Contacts`) and an **Order the project** action button.
- Interactive `Day` / `Night` theme switcher saved in `localStorage` — on first visit, the theme is automatically selected based on the time of day (`18:00 – 06:00` night mode) with `iziToast` notifications.

![header](/img/portfolio/header.png)

2\. **Responsive Mobile Menu:**

- Full-screen adaptive navigation modal for mobile and tablet devices (`360px`, `768px`, `1280px+`) with smooth section scrolling and social media links.

![menu](/img/portfolio/menu.png)

3\. **Hero Section:**

- Eye-catching introduction with responsive `Retina (1x/2x)` imagery, brand statement, and quick links to social profiles (`Instagram`, `Facebook`, `LinkedIn`, `GitHub`).

![hero](/img/portfolio/hero.png)

4\. **About Me Section:**

- Detailed developer profile featuring personal bio, education timeline, and key development roles with `AOS` scroll animations.

![about-me](/img/portfolio/about-me.png)

5\. **Tech Skills Marquee:**

- Dual-ribbon infinite scrolling marquee highlighting core technologies (`HTML/CSS`, `JavaScript`, `React`, `Node.js`, `React Native`, `TypeScript`).

![skills](/img/portfolio/skills.png)

6\. **My Projects Gallery:**

- Interactive showcase of 10 web projects with `Retina (1x/2x)` previews, technology tags, external live-demo links, and incremental **Load More** pagination (3 projects per step).

![my-projects](/img/portfolio/my-projects.png)

7\. **Benefits Section:**

- Structured presentation of key cooperation advantages (`Expertise`, `Communication`, `Art`, `Urgent execution`) with custom SVG icons and hover effects.

![benefits](/img/portfolio/benefits.png)

8\. **Frequently Asked Questions (FAQ):**

- Interactive accordion powered by `Accordion.js` providing clear answers to common questions about development stacks, deadlines, payment methods, and workflow.

![faq](/img/portfolio/faq.png)

9\. **Customer Reviews Slider:**

- Dynamically fetches real reviews from a backend `API` via `Axios` with automatic `WebP` image support detection.
- Interactive responsive carousel built with `Swiper` and keyboard/button navigation.

![reviews](/img/portfolio/reviews.png)

10\. **Work Together Contact Form:** - Interactive communication form with real-time email pattern validation, `Axios` `POST` submission, `iziToast` alerts, and a confirmation modal window (`Escape` key and backdrop close support).

![together](/img/portfolio/together.png)

11\. **Footer & Scroll-to-Top Button:** - Clean footer with brand logo, social media links, and copyright info.

![footer](/img/portfolio/footer.png)

    - Floating **Scroll to Top** button that smoothly returns the user to the top of the page.

![button](/img/portfolio/button.png)

## Stages of implementation:

1\. **Interface design:**

- Designing layouts in `Figma`, creating a stylish and user-friendly interface suitable for all sections of the site.
- Choosing color palettes (`Poppins` & `Impact` typography) for `day` and `night` modes.

2\. **Development of functionality:**

- Using modular `HTML5` partials (`vite-plugin-html-inject`) for clean site structure.
- Styling the site with modular `CSS3` and `Retina` responsive images.
- Implementing dynamic elements in `JavaScript` (`Swiper`, `Accordion.js`, `AOS`, `Axios`, `iziToast`, theme switcher, and incremental project loading).

3\. **Testing and Publishing:**

- Testing features across mobile, tablet, and desktop viewports and browsers.
- Publishing to `GitHub Pages` via `Vite` and verifying feedback form submissions and automatic theme switching.

## Advantages of using:

- Stylish design and full adaptability for smartphones, tablets, and desktops.
- Easy access to contact information and quick communication via the validated feedback form.
- Dynamic `day`/`night` theme switching based on the time of day or user preference.
- Clear presentation of projects, tech stack, customer reviews, and FAQ.
- Smooth `AOS` scroll animations and interactive carousels that enhance user engagement.

## Technologies used:

1\. **Programming languages and markup:**

- `HTML5` (modular partials)
- `CSS3` (responsive `Media Queries`, `Flexbox`, `Retina 2x`)
- `JavaScript (ES6+)`

2\. **Libraries & Plugins:**

- `Swiper` (reviews slider)
- `Accordion.js` (FAQ section)
- `AOS` (Animate On Scroll)
- `Axios` (REST API requests)
- `iziToast` (notifications)
- `Modern Normalize`

3\. **Build Tools & Design:**

- `Vite` (`vite-plugin-html-inject`, `vite-plugin-svg-sprite`)
- `Figma`
- `Git` & `GitHub Pages`

---

This portfolio website serves as a complete personal showcase on the web, combining modern visual design with interactive features for user convenience. Thanks to its responsive layout, smooth animations, and intuitive navigation, it is an effective tool for attracting new clients and employers.
