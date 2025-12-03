# Getting Started with Crypto Dashboard

This guide will help you set up the Crypto Dashboard project on your local machine for development and testing.

## Prerequisites

Before you begin, ensure you have the following installed:

-   **Node.js**: Version 18.0.0 or higher. [Download Node.js](https://nodejs.org/)
-   **npm**: Version 9.0.0 or higher (usually comes with Node.js).
-   **Git**: For version control. [Download Git](https://git-scm.com/)
-   **VS Code** (Recommended): With ESLint and Prettier extensions installed.

## Installation

1.  **Clone the Repository**

    Open your terminal and run:

    ```bash
    git clone https://github.com/Asim00798/crypto-dashboard.git
    cd crypto-dashboard
    ```

2.  **Install Dependencies**

    Install the project dependencies using npm:

    ```bash
    npm install
    ```

    > **Note:** This will also trigger the `prepare` script to set up Husky git hooks.

## Development

### Starting the Dev Server

To start the local development server with hot-reload:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Building for Production

To create a production-ready build:

```bash
npm run build
```

The output will be in the `dist/` directory. You can preview the build locally using:

```bash
npm run preview
```

## Project Structure

Familiarize yourself with the key directories:

-   `src/app`: Contains the Redux store, providers, and global routing.
-   `src/features`: Contains the main feature modules (e.g., `crypto`, `dashboard`).
-   `src/layout`: Contains global layout components like `Navbar` and `Footer`.
-   `src/shared`: Contains reusable UI components, hooks, and utilities.
-   `src/styles`: Contains global CSS and theme variables.

## Common Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the app for production |
| `npm run lint` | Runs ESLint to check for code quality issues |
| `npm run format` | Formats code using Prettier |
| `npm run test` | Runs unit tests with Vitest |
| `npm run type-check` | Runs TypeScript type checking |

## Troubleshooting

-   **"Husky install failed"**: Ensure you have git initialized in the project. Run `git init` if needed.
-   **"Module not found"**: Try deleting `node_modules` and `package-lock.json`, then run `npm install` again.
-   **"Port 5173 already in use"**: Vite will automatically try the next available port (e.g., 5174). Check the terminal output for the correct URL.
