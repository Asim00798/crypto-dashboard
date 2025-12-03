# Contributing to Crypto Dashboard

Thank you for your interest in contributing! We welcome pull requests from the community. Please review the following guidelines to ensure a smooth contribution process.

## Git Workflow

We follow a feature-branch workflow:

1.  **Fork the repository** on GitHub.
2.  **Clone your fork** locally.
3.  **Checkout the `dev` branch** as your base:
    ```bash
    git checkout dev
    git pull origin dev
    ```
4.  **Create a new branch** for your feature or fix:
    ```bash
    git checkout -b feat/my-awesome-feature
    # or
    git checkout -b fix/issue-description
    ```

## Coding Standards

-   **TypeScript**: We use strict TypeScript. Avoid `any` types whenever possible. Define interfaces for props and API responses.
-   **React**: Use Functional Components and Hooks. Avoid Class Components.
-   **Styling**: Use Bootstrap classes where possible. For custom styles, use CSS Modules or the global theme variables in `src/styles/theme.css`.
-   **State Management**: Use Redux Toolkit slices for global state and RTK Query for data fetching.

## Quality Control (Husky)

This project uses **Husky** and **lint-staged** to enforce quality standards before every commit.

When you run `git commit`, the following checks will run automatically:
1.  **ESLint**: Checks for code quality errors.
2.  **Prettier**: Formats your code to match the project style.

If these checks fail, your commit will be blocked. Fix the reported errors and try committing again.

## Submitting a Pull Request

1.  **Push your branch** to your forked repository.
2.  Open a **Pull Request** against the `dev` branch of the original repository.
3.  Provide a clear description of your changes and link to any relevant issues.
4.  Wait for code review. We may ask for changes before merging.

## Reporting Issues

If you find a bug or have a feature request, please open an issue on GitHub. Provide as much detail as possible, including steps to reproduce the bug.
