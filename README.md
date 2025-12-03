# Crypto Dashboard

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![React](https://img.shields.io/badge/react-19.2.0-61dafb.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.9.3-3178c6.svg)

A professional, enterprise-grade cryptocurrency dashboard built with **React**, **TypeScript**, and **Redux Toolkit**. This application provides real-time crypto data, interactive charts, and a seamless user experience using **Bootstrap 5** for styling.

## 🚀 Overview

The Crypto Dashboard is designed to track cryptocurrency prices, trends, and market data. It leverages **RTK Query** for efficient data fetching and caching, ensuring the UI remains responsive and up-to-date. The project follows a clean, feature-based architecture suitable for scalable enterprise applications.

## ✨ Features

-   **Real-time Coin List**: View top cryptocurrencies with live price updates.
-   **Search & Filtering**: Instantly search for coins and filter by various metrics.
-   **Sorting**: Sort coins by price, market cap, and 24h change.
-   **Detailed Coin Views**: Interactive charts and deep-dive data for individual assets.
-   **Watchlist**: Pin your favorite coins for quick access (persisted locally).
-   **Responsive Design**: Fully optimized for mobile, tablet, and desktop.
-   **Theme Toggle**: Switch between Light and Dark modes.
-   **Robust Error Handling**: Graceful degradation and user-friendly error messages.

## 🛠️ Tech Stack

-   **Core**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/)
-   **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/), [RTK Query](https://redux-toolkit.js.org/rtk-query/overview)
-   **Routing**: [React Router v7](https://reactrouter.com/)
-   **Styling**: [Bootstrap 5](https://getbootstrap.com/), CSS Modules, Custom Theme Variables
-   **Quality Assurance**: [Vitest](https://vitest.dev/), [MSW](https://mswjs.io/) (Mock Service Worker), [Husky](https://typicode.github.io/husky/) (Pre-commit hooks)

## 📂 Architecture

The project follows a feature-slice design pattern:

```
src/
├── app/                # App-wide configuration (store, providers, routes)
├── features/           # Domain-specific features (crypto, dashboard, watchlist)
├── layout/             # Global layout components (Navbar, Footer)
├── shared/             # Reusable UI components, hooks, and utilities
├── styles/             # Global styles and theme definitions
├── App.tsx             # Root component
└── main.tsx            # Entry point
```

## 🏁 Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm (v9 or higher)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Asim00798/crypto-dashboard.git
    cd crypto-dashboard
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## 📖 Usage

-   **Dashboard**: The landing page shows trending coins and market highlights.
-   **Market**: Browse the full list of cryptocurrencies. Use the search bar to find specific assets.
-   **Watchlist**: Click the star icon (⭐) on any coin to add it to your watchlist.
-   **Theme**: Toggle the sun/moon icon in the navbar to switch themes.

## 🧪 Testing

We use **Vitest** for unit and integration tests.

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch
```

## 🤝 Contributing

We welcome contributions! Please follow our standard workflow:

1.  Checkout the `dev` branch.
2.  Create a feature branch (`feat/my-feature`).
3.  Commit your changes (Husky will verify linting and formatting).
4.  Push to your fork and submit a Pull Request.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed guidelines.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
