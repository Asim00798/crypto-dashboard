import React from 'react';
import { useTheme } from '@/app/providers/ThemeProvider';

export const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="btn btn-outline-warning btn-sm"
            aria-label="Toggle theme"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            {theme === 'light' ? (
                <>
                    <i className="bi bi-moon-stars-fill"></i>
                    <span className="d-none d-md-inline ms-1">Dark</span>
                </>
            ) : (
                <>
                    <i className="bi bi-sun-fill"></i>
                    <span className="d-none d-md-inline ms-1">Light</span>
                </>
            )}
        </button>
    );
};
