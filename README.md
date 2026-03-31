# GameScope

A modern web application that displays a curated collection of video games with ratings and details. GameScope fetches real-time game data from the RAWG Video Games Database API and presents them in an attractive, responsive card layout.

## 🎮 Features

- **Real-time Game Data**: Fetches current game information from the RAWG API
- **Game Cards**: Each game is displayed with:
  - Game title
  - Rating (out of 5 stars)
  - Background cover image
  - "Play Now" action button
- **Loading Indicator**: Professional loading spinner while data is being fetched
- **Responsive Design**: Adapts seamlessly to different screen sizes
- **Error Handling**: Graceful error messages if data fails to load
- **Modern UI**: Clean, minimalist design with smooth animations

## 📱 Responsive Behavior

- **Desktop (1130px+)**: Two-column card layout with horizontal card orientation
- **Mobile/Tablet (<1130px)**: Single-column layout with vertical card orientation

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **API**: [RAWG Video Games Database API](https://rawg.io/api)
- **Styling**: Custom CSS with flexbox layout and media queries

## 📁 Project Structure

```
gamescope/
├── index.html      # Main HTML file with page structure
├── script.js       # JavaScript logic for data fetching and rendering
├── style.css       # Styling and responsive design
└── README.md       # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (to fetch game data from RAWG API)

### Installation

1. Clone or download the project files
2. Open `index.html` in your web browser
3. The application will automatically load and display games

```bash
# Simply open the file:
open index.html
```

## 💻 How It Works

1. **Page Load**: The loading spinner appears on page load
2. **Data Fetch**: JavaScript sends a request to the RAWG API to fetch games
3. **Rendering**: Game cards are dynamically created and displayed
4. **Spinner Hide**: After 1 second, the loading spinner is hidden
5. **Display**: Users can see all game cards with curation and ratings

## 🔗 API Integration

The application uses the **RAWG Video Games Database API**:

- **Endpoint**: `https://api.rawg.io/api/games`
- **API Key**: Included in the application.
- **Data Retrieved**: Game titles, ratings, and background images

## 🎨 Styling Highlights

- **Card Design**: Clean card layout with image preview and content section
- **Loading Spinner**: Animated circular spinner for better UX
- **Responsive**: Breakpoint at 1130px for different layouts
- **Button Styling**: Interactive "Play Now" buttons on each card

## ⚠️ Error Handling

If an error occurs during data fetching, the application displays an error message instead of the loading spinner, allowing users to understand what went wrong.

## 🔮 Future Enhancements

Potential improvements for future versions:
- Search and filter functionality
- Game category/genre filtering
- Pagination for browsing more games
- Click-through to game details page
- Favorites/wishlist feature
- Dark mode toggle
- Game sorting options (by rating, popularity, etc.)

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

---
