# OmniStore — React Product Grid (Week 1)

A responsive e-commerce product catalogue built with **React** and **Vite** as part of my Frontend Developer Internship at **SkillMe**.

## Features
- **Modular Component Architecture:** Clean, reusable `Header`, `ProductGrid`, `ProductCard`, and `Footer` components with top-down prop flow.
- **Dynamic List Rendering:** Renders product data from a structured `products.js` file using `.map()` with unique `key` props.
- **Conditional Rendering & Dynamic Discounts:** Automatically calculates and displays `% OFF` badges alongside strikethrough original prices for discounted items.
- **Localized Currency Formatting:** Formats prices cleanly in Indian Rupees (`INR`) via `toLocaleString('en-IN')`.
- **Responsive UI & Polish:** 4-column CSS Grid (`auto-fill` + `minmax`), custom SVG logo, star ratings, hover zoom animations, and `loading="lazy"` for images.

## Tech Stack
- React
- Vite
- CSS3 (Grid & Flexbox)

## Run Locally
```bash
git clone [https://github.com/Deepanjan-Das918/omnistore.git](https://github.com/Deepanjan-Das918/omnistore.git)
cd omnistore
npm install
npm run dev
