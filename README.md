# 🎬 CineVault – Movie Watchlist Manager

A React application to manage and organize your personal movie watchlist.

---

## 🚀 Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
src/
├── context/
│   └── MovieContext.js       # Global state (Context API + useMovies hook)
├── components/
│   ├── Sidebar.js / .css     # Navigation sidebar with React Router NavLink
│   ├── MovieCard.js / .css   # Individual movie card (watch, favorite, delete)
│   ├── MovieGrid.js / .css   # Responsive grid that maps movies → MovieCard
│   ├── StatCard.js / .css    # Summary statistic card for the Dashboard
│   ├── AddMovieModal.js/.css # Modal form to add a new movie
│   └── StarRating.js / .css  # 5-star visual rating display
├── pages/
│   ├── Dashboard.js / .css   # Stats, genre breakdown, recently added
│   ├── Movies.js / .css      # Full movie list with search & filters
│   ├── Favorites.js / .css   # Favorited movies with live count banner
│   └── Watchlist.js / .css   # Unwatched movies with progress banner
├── utils/
│   └── constants.js          # GENRES array, GENRE_COLORS map
├── App.js                    # Root component – Router + MovieProvider
├── index.js                  # ReactDOM entry point
└── index.css                 # Global CSS variables & reset
```

---

## ✅ Features

| Feature | Location |
|---|---|
| Dashboard with 4 summary cards | `pages/Dashboard.js` |
| Add / Delete movies | `components/AddMovieModal.js`, `MovieCard.js` |
| Mark watched / unwatched | `components/MovieCard.js` |
| Mark / unmark favorites | `components/MovieCard.js` |
| Search + filter movies | `pages/Movies.js` |
| Dynamic `.map()` rendering | `components/MovieGrid.js` |
| React Router navigation | `App.js`, `components/Sidebar.js` |
| Live badge counters in sidebar | `components/Sidebar.js` |
| Global state via Context API | `context/MovieContext.js` |
| Responsive layout | All CSS files |

---

## 🎨 Tech Stack

- **React 18** – functional components, hooks
- **React Router v6** – client-side routing
- **Context API** – global movie state
- **CSS Modules (plain CSS)** – scoped styles per component
- **Google Fonts** – Bebas Neue + DM Sans
