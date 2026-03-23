# 🎮 GameScope

GameScope is a modern web application that helps users discover, search, and explore video games using real-time data from the RAWG Video Games Database API.

The application provides a clean and responsive interface where users can browse games, view detailed information, filter results based on different criteria, and sort games according to ratings, popularity, and release dates.

This project is built as part of a learning milestone to practice real-world frontend architecture, API integration, and performance-focused development using modern web technologies.

---

## 🚀 Project Purpose

The main goal of GameScope is to build a scalable and performant game discovery platform while focusing on:

* Understanding real-world API integration
* Writing clean and maintainable TypeScript code
* Building UI using TailwindCSS utility-first approach
* Using Next.js features like Server Components and routing
* Implementing search, filtering, and sorting functionality

---

## 🌐 Public API Used

This project uses the **RAWG Video Games Database API**.

RAWG provides comprehensive video game data including:

* Game titles
* Ratings
* Release dates
* Platforms
* Genres
* Screenshots
* Descriptions
* Publishers and developers

API Documentation: https://rawg.io/apidocs

---

## ✨ Planned Features

### 🔎 Game Discovery

* Browse trending and popular games
* Infinite scrolling or pagination

### 🔍 Search

* Search games by name

### 🎯 Filtering

* Filter by genre
* Filter by platform
* Filter by release year

### 📊 Sorting

* Sort by rating
* Sort by popularity
* Sort by release date

### 📄 Game Details Page

* Full description
* Screenshots
* Platforms
* Genres
* Ratings
* Release information

### ⚡ Performance Features (Later Milestones)

* Server-side data fetching
* Optimized image loading
* Skeleton loaders / loading states
* Error handling UI

---

## 🛠️ Tech Stack

* **Framework:** Next.js
* **Language:** TypeScript
* **Styling:** TailwindCSS
* **API Calls:** Native Fetch API (No Axios or external data libraries)
* **Version Control:** Git & GitHub

---

## 📁 Project Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/gamescope.git
cd gamescope
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Add Environment Variables

Create a `.env.local` file in the root directory:

```
NEXT_PUBLIC_RAWG_API_KEY=your_api_key_here
```

### 4️⃣ Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

---

## 🎯 Future Improvements

* Dark / Light theme toggle
* Wishlist / Favorites system
* Debounced search
* Advanced filters
* SEO optimization
* Caching and revalidation
* Mobile-first UX refinements

---

## 📌 Status

🚧 Currently in Planning & Initial Development Phase

---

## 👨‍💻 Author

Nitesh Kumar
Frontend Developer Learner
