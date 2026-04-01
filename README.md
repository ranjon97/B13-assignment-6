# DigiTools

A modern digital tools marketplace built with React.js. Browse, select, and purchase premium AI-powered tools for creators, marketers, and businesses.

## Description

DigiTools is a responsive single-page application that showcases a curated collection of digital productivity tools. Users can browse products, add them to a cart, view their selections, and proceed to checkout, all with smooth toast notifications powered by React-Toastify.

## Technologies Used

- **React.js** (v18) with Vite
- **Plain CSS** with CSS custom properties (no Tailwind needed)
- **React-Toastify** for cart action notifications
- **Manrope** Google Font for clean typography
- **JSON** as the static product data source

## Features

1. **Product and Cart Toggle** - Switch between the product grid and cart view with a button. The cart tracks all selected items with live price totals and a checkout action.

2. **React-Toastify Notifications** - Every cart action (add, remove, checkout) triggers a contextual toast so users always get clear feedback.

3. **Fully Responsive Design** - Adapts cleanly from desktop (3-column grid) to tablet (2-column) to mobile (1-column), with a hamburger navigation menu on small screens.

## Getting Started

```bash
git clone https://github.com/your-username/digitools.git
cd digitools
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Project Structure

```
src/
  components/
    Navbar.jsx       - Sticky nav with live cart count
    Banner.jsx       - Hero with tool preview grid
    Stats.jsx        - Platform statistics
    MainSection.jsx  - Products / Cart toggle and state
    ProductCard.jsx  - Product card with Buy Now button
    CartSection.jsx  - Cart list, totals, checkout
    Steps.jsx        - How it works steps
    Pricing.jsx      - Three pricing plan cards
    Footer.jsx       - Footer with links and socials
  data/
    products.json    - 8 product entries
  App.jsx            - Root with shared cart state
  index.css          - All styles and CSS variables
```
