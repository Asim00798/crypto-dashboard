// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: "crypto_dashboard_auth_token",
  USER_PREFERENCES: "crypto_dashboard_user_prefs",
  WATCHLIST: "crypto_dashboard_watchlist",
  THEME: "crypto_dashboard_theme",
} as const;

export const API_ENDPOINTS = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || "https://api.coingecko.com/api/v3",
  CRYPTO_LIST: "/coins/markets",
  CRYPTO_DETAIL: "/coins",
} as const;

export const CACHE_TIMES = {
  CRYPTO_LIST: 5 * 60 * 1000, // 5 minutes
  CRYPTO_DETAIL: 10 * 60 * 1000, // 10 minutes
} as const;
