# SOA News Aggregator

A functional, responsive news aggregation application built with **React.js**. This project demonstrates core React concepts including Hooks, Context API, Higher-Order Components, and functional state management.

![SOA News Preview](https://via.placeholder.com/1200x600?text=SOA+News+Dashboard)

## � Syllabus Requirements Implemented

This project fully aligns with the course syllabus and includes the following technical deliverables:

*   **React Components**: Modular, reusable functional components (e.g., `NewsCard`, `Navbar`, `FeaturedSlider`).
*   **Props & State**: extensive use of `props` for data passing and `useState` for local state management (loading states, search queries).
*   **Hooks**:
    *   `useState`: Managing UI state.
    *   `useEffect`: Handling side effects like data fetching.
    *   **Custom Hooks**: `useNewsFetch` for encapsulating API logic.
*   **JSON Data Fetching**: Asynchronous data fetching from external APIs (NewsAPI.org) using `fetch`/`axios` patterns.
*   **React Router**: Navigation between Home, Categories, and Bookmarks using `Link` and dynamic routing params.
*   **Higher-Order Components (HOC)**: Implemented `withNewsState` HOC to handle loading/error states across different feeds.
*   **Context API**: `NewsContext` used for global state management (User Country Preference, Bookmarks, and Date Filters) to avoid prop drilling.
*   **Styling**: Responsive design using modern CSS utilities and modular structure.
*   **Clean Folder Structure**: Organized codebase separation concerns (Logic vs UI).

## � Features

-   **Live News Feed**: Real-time headlines fetched via JSON API.
-   **Global & Local Config**: Users can switch regions (Context API state).
-   **Search Functionality**: Dynamic filtering of news articles.
-   **Date Range Filters**: specific filtering logic using Date objects.
-   **Bookmarks System**: Local storage integration to save favorite articles.
-   **Smart Image Handling**: Fallbacks for missing images.

## 🛠️ Project Structure

```
src/
├── components/          # Reusable React UI Components
│   ├── hoc/             # Higher-Order Components (withNewsState)
│   ├── ui/              # Generic UI elements (Buttons, Inputs)
│   ├── Navbar.tsx       # Navigation
│   ├── NewsGrid.tsx     # Grid Layout
│   └── NewsCard.tsx     # Single Article Component
├── context/             # Global State (Context API)
│   └── NewsContext.tsx  # User preferences & Bookmarks
├── hooks/               # Custom React Hooks
│   └── useNewsFetch.ts  # Data fetching logic
├── lib/                 # Utilities & API helpers
└── types/               # TypeScript Interfaces
```

## ⚡ Getting Started

### Prerequisites

-   Node.js installed
-   npm or yarn

### Installation & Run

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/soa-news.git
    cd soa-news
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Setup Environment:**
    Create a `.env` file and add your API Key:
    ```env
    REACT_APP_NEWS_API_KEY=your_api_key_here
    ```

4.  **Start the Application:**
    ```bash
    npm start
    ```
    The app will open at `http://localhost:3000`.

## 🤝 Contributing

1. Fork the project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License.
