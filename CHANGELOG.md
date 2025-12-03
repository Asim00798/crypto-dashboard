# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-12-03

### Added
-   **Dashboard**: Real-time trending coins section.
-   **Crypto List**: Searchable, sortable list of top cryptocurrencies.
-   **Coin Details**: Detailed view with price charts and market data.
-   **Watchlist**: LocalStorage-persisted watchlist for favorite coins.
-   **Theme**: Dark/Light mode toggle.
-   **Architecture**: Enterprise-grade folder structure (`features/`, `shared/`, `app/`).
-   **CI/CD**: Husky pre-commit hooks for linting and formatting.

### Changed
-   Refactored codebase to use Redux Toolkit and RTK Query.
-   Migrated to Vite for faster build times.
-   Updated all dependencies to latest stable versions.

### Fixed
-   Resolved responsive layout issues on mobile devices.
-   Fixed API rate limiting handling with graceful error states.
-   Corrected "Watchlist" empty state rendering logic.
