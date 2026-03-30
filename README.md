# Product App

A React-based Product Dashboard that fetches products from the Fake Store API. Supports admin login, product CRUD operations, search, sort, and pagination.

---

## Prerequisites

- **Node.js** (v16 or above) — [Download](https://nodejs.org/)
- **npm** (comes with Node.js)

---

## Setup Steps

```bash
# 1. Clone or extract the project
cd Product-App/productapp

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**

---

## Project Structure

```
productapp/
├── public/
│   └── index.html
├── src/
│   ├── App.js                  # Root component with routing
│   ├── App.css                 # All styles (global + component)
│   ├── index.js                # Entry point
│   ├── components/
│   │   ├── Header.js           # Top navbar with Admin Login/Logout button
│   │   ├── Footer.js           # Footer with copyright
│   │   ├── AdminLogin.js       # Admin login modal (username/password form)
│   │   ├── AddProductForm.js   # Form to add new product (admin only)
│   │   ├── SearchBar.js        # Live product search input
│   │   ├── ProductList.js      # Grid layout rendering ProductCards
│   │   ├── ProductCard.js      # Single product card with View/Delete buttons
│   │   └── ProductModal.js     # Modal showing full product details
│   └── pages/
│       └── Home.js             # Main page — state management & business logic
└── package.json
```

---

## Features

### 1. Fetch Products from API
- Products are fetched from `https://fakestoreapi.com/products` on page load.
- Custom (user-added) products stored in `localStorage` are merged with API data.

### 2. Admin Login / Logout
- Click **"Admin Login"** in the header.
- Credentials: **Username:** `admin` | **Password:** `1234`
- Admin features unlock after login: Add Product form and Delete buttons.
- Click **"Logout"** to switch back to normal user mode.

### 3. Add Product (Admin Only)
- Visible only when logged in as admin.
- Fill in title, description, price, and upload an image.
- New products are saved to `localStorage` and appear at the top of the list.

### 4. Delete Product (Admin Only)
- **On Card:** A red "Delete" button appears on each product card (admin only).
- **In Modal:** The product detail modal also shows a "Delete" button (admin only).
- Clicking Delete instantly removes the product from the list. No confirmation needed.

### 5. View Product Details
- Click **"View"** on any product card.
- A modal opens with the product image, title, price, and full description.
- Click **"Close"** or click outside the modal to dismiss it.

### 6. Search Products
- Type in the search bar to filter products by title in real-time.

### 7. Sort Products
- Use the dropdown to sort by:
  - Price: Low to High
  - Price: High to Low
  - Title: A–Z

### 8. Pagination
- Products are displayed 8 per page.
- Navigate using **Prev** / **Next** buttons.

---

## How It Works (Solution Explanation)

### State Management
All state is managed in `Home.js` using React `useState`:
- `products` — full product list (API + custom)
- `filtered` — current filtered/sorted view
- `isAdmin` — whether admin is logged in
- `currentPage` — pagination tracker

### Data Flow
```
Home.js (state + logic)
  ├── Header        ← login/logout controls
  ├── AdminLogin    ← modal with login form
  ├── AddProductForm← adds to products state + localStorage
  ├── SearchBar     ← filters products by title
  └── ProductList   ← renders grid of ProductCards
        └── ProductCard  ← View & Delete buttons
              └── ProductModal ← full details via React Portal
```

### Key Technical Details
- **React Portals** — `ProductModal` uses `ReactDOM.createPortal()` to render outside the card DOM, avoiding CSS overflow/transform issues.
- **Functional State Updates** — `deleteProduct` uses `setProducts(prev => ...)` to avoid stale closure bugs.
- **String ID Comparison** — `String(item.id) !== String(id)` ensures delete works regardless of ID type (number vs string).
- **localStorage Persistence** — Custom products survive page refresh. API products are re-fetched each time.
- **CSS pointer-events** — `.card::before` gradient border uses `pointer-events: none` so it doesn't block button clicks.

---

## Technologies Used

- React 19
- JavaScript (ES6+)
- CSS3 (Flexbox, Grid, Gradients, Animations)
- Fake Store API
- localStorage

---

## Author

Made by **Vaishali** — © 2026

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
