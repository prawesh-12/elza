# Authentication-Based E-Commerce Dashboard

## Design inspiration

```bash
https://dribbble.com/shots/19745617-Clothing-Shop-Landing-Page
```

## Previews

<table>
  <tr>
    <td><img src="public/login-screen.png" alt="loading screen page" width="100%"/></td>
    <td><img src="public/dashboard.png" alt="Teacher login page" width="100%"/></td>
  </tr>
</table>

## Tech Stack

- React 18
- Vite
- React Router DOM
- Tailwind CSS
- Headless UI
- Lucide React
- React Hot Toast
- DummyJSON API

## Features

- User registration and login using `localStorage`
- Protected routes for dashboard, products, cart, and profile
- Session expiration handling with a floating countdown timer
- Product listing, search, category filtering, and load more behavior
- Cart persistence with quantity controls and order summary
- Profile editing with local user/session updates
- Responsive dashboard sections styled to match the project reference

## Routes

- `/login` - login screen
- `/register` - registration screen
- `/dashboard` - protected homepage/dashboard
- `/products` - protected product catalog
- `/cart` - protected cart page
- `/profile` - protected profile page

## Local Storage Keys

- `users` - registered users
- `session` - active logged-in session with expiry
- `cart` - persisted cart items
- `theme` - saved color theme

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```text
src/
  components/
    auth/
    layout/
    products/
    ui/
  constants/
  context/
  hooks/
  pages/
  services/
  utils/
```

## Authentication and Session Model

- Registration stores a user record in `localStorage`
- Login creates a session with a 5-minute expiry window
- Protected routes redirect unauthenticated users to `/login`
- Expired sessions are cleared automatically and force re-login

## Product Data

Product data is fetched from DummyJSON:

- `https://dummyjson.com/products`
- `https://dummyjson.com/products/category/:category`
- `https://dummyjson.com/products/search?q=:query`

## Notes

- This project is frontend-only. There is no backend or database.
- Passwords are stored client-side for demo purposes only.
