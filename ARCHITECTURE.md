# Crypto Dashboard - Enterprise Architecture Guide

## 📋 Table of Contents

1. [Overview](#overview)
2. [Folder Structure](#folder-structure)
3. [State Management](#state-management)
4. [Feature Structure](#feature-structure)
5. [API Layer (RTK Query)](#api-layer)
6. [Shared Resources](#shared-resources)
7. [Integration Steps](#integration-steps)
8. [Best Practices](#best-practices)
9. [Code Examples](#code-examples)

## 🎯 Overview

This is a modern, scalable, enterprise-grade React + TypeScript architecture for a cryptocurrency dashboard application. It follows industry best practices including:

- **Feature-based folder structure**: Each feature is self-contained with its own logic
- **Redux Toolkit + RTK Query**: Global state management and server-side data fetching
- **Lazy loading routes**: Code-splitting for better performance
- **Type-safe**: Full TypeScript coverage with strict mode
- **Reusable hooks & utilities**: Shared custom hooks and utility functions
- **Component-based**: Stateless UI components with prop-driven rendering
- **Performance optimized**: Memoization, caching, and throttling built-in

---

## 📁 Folder Structure

```
src/
├── app/                          # App-level configuration
│   ├── hooks.ts                  # Redux typed hooks (useAppDispatch, useAppSelector)
│   ├── store/
│   │   └── index.ts              # Redux store setup with all slices & APIs
│   ├── providers/
│   │   ├── AppProviders.tsx      # Redux Provider wrapper
│   │   └── ThemeProvider.tsx     # Theme context provider
│   └── routes/
│       └── AppRoutes.tsx         # React Router with lazy-loaded pages
│
├── features/                     # Feature-based domains
│   ├── crypto/                   # Crypto feature
│   │   ├── api/
│   │   │   └── cryptoApi.ts      # RTK Query API endpoints
│   │   ├── components/
│   │   │   ├── CryptoList.tsx    # Crypto list table/cards
│   │   │   ├── CryptoListCard.tsx # Mobile card view
│   │   │   ├── CryptoListItem.tsx # Table row item
│   │   │   └── CoinDetail.tsx    # Coin detail component
│   │   ├── hooks.ts              # Crypto-specific hooks (placeholder)
│   │   ├── pages/
│   │   │   ├── CryptoDetailPage.tsx  # Coin detail page
│   │   │   └── SearchPage.tsx        # Search page
│   │   └── styles/
│   │       └── crypto-animations.css # Price change animations
│   │
│   └── dashboard/                # Dashboard feature
│       ├── api/                  # Dashboard API (placeholder for future)
│       ├── DashboardPage.tsx     # Main dashboard page
│       ├── dashboardSlice.ts     # Redux slice (favorites, alerts)
│       ├── selectors.ts          # Redux selectors
│       ├── hooks.ts              # Custom hooks (useDashboard)
│       └── components/
│           └── TrendingCard.tsx  # Trending cryptos card
│
├── layout/                       # App shell components
│   ├── GlobalLayout.tsx          # Main layout with Navbar + Outlet + Footer
│   ├── Navbar/
│   │   └── Navbar.tsx            # Navigation bar component
│   └── Footer/
│       └── Footer.tsx            # Footer component
│
├── shared/                       # Shared resources
│   ├── components/               # Reusable UI components
│   │   ├── LiveIndicator.tsx     # Live data indicator
│   │   └── ThemeToggle.tsx       # Dark/light theme toggle
│   ├── hooks/                    # Reusable hooks
│   │   ├── index.ts              # Hook exports
│   │   └── useFavorites.ts       # Favorites management hook
│   ├── utils/                    # Pure utility functions
│   │   └── index.ts              # Formatters, storage, debounce, throttle
│   ├── constants/                # App-wide constants
│   │   └── index.ts
│   └── types/                    # Shared TypeScript types
│       ├── api.ts                # API response types
│       └── index.ts              # Type exports
│
├── styles/                       # Global styles
│   ├── globals.css               # Global CSS variables and resets
│   └── theme.css                 # Theme-specific styles
│
├── assets/                       # Static files
│   └── react.svg
│
├── __mocks__/                    # Mock data for development
│   └── data.ts
│
├── __tests__/                    # Global tests
│
├── App.tsx                       # Main App component
├── App.css                       # App-level styles
├── index.css                     # Global styles (Bootstrap imports)
├── main.tsx                      # Entry point
└── vite-env.d.ts                 # Vite type definitions
```

---

## 🏪 State Management

### Redux Store Setup

```typescript
// src/app/store/index.ts
import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { cryptoApi } from "../../features/crypto/api/cryptoApi";
import dashboardReducer from "../../features/dashboard/dashboardSlice";

export const store = configureStore({
  reducer: {
    // API slices
    [cryptoApi.reducerPath]: cryptoApi.reducer,

    // Feature slices
    dashboard: dashboardReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(cryptoApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### Features:

- **Redux Toolkit**: Simplified Redux with built-in best practices
- **RTK Query**: Built-in data fetching, caching, and synchronization
- **Type-safe**: Full TypeScript support with RootState and AppDispatch
- **DevTools**: Redux DevTools integration for debugging

---

## 🔧 Feature Structure

Each feature follows this pattern:

### 1. **Types**

```typescript
// features/auth/types/index.ts
export interface User {
  id: string;
  email: string;
  username: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}
```

### 2. **Redux Slice**

```typescript
// features/auth/authSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: AuthState = {
  /* ... */
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      storage.set("AUTH_TOKEN", action.payload.token);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      storage.remove("AUTH_TOKEN");
    },
  },
});

export default authSlice.reducer;
```

### 3. **Selectors**

```typescript
// features/auth/selectors.ts
export const selectUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) =>
  state.auth.isAuthenticated;
```

### 4. **Custom Hooks**

```typescript
// features/auth/hooks.ts
export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const handleLogout = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  return { user, isAuthenticated, logout: handleLogout };
};
```

### 5. **RTK Query API**

```typescript
// features/auth/api/authApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.example.com",
    prepareHeaders: (headers) => {
      const token = storage.get<string>("AUTH_TOKEN");
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginPayload>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
    }),
  }),
});

export const { useLoginMutation } = authApi;
```

### 6. **Page Component**

```typescript
// features/dashboard/DashboardPage.tsx
import React, { Suspense, useMemo } from 'react';
import { useGetCryptoListQuery } from '../crypto/api/cryptoApi';
import { useDashboard } from './hooks';

export const DashboardPage: React.FC = () => {
  const { favorites } = useDashboard();

  const queryParams = useMemo(
    () => ({
      vs_currency: 'usd',
      order: 'market_cap_desc',
      per_page: 50,
      page: 1,
    }),
    []
  );

  const { data: cryptoList, isLoading, error } = useGetCryptoListQuery(queryParams);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading data</div>;

  return (
    <div className="dashboard-page">
      <h1>Cryptocurrency Dashboard</h1>
      <Suspense fallback={<div>Loading components...</div>}>
        <CryptoList cryptos={cryptoList || []} />
      </Suspense>
    </div>
  );
};
```

### 7. **UI Components**

```typescript
// features/crypto/components/CryptoList.tsx
interface CryptoListProps {
  cryptos: CryptoMarket[];
  onToggleFavorite?: (id: string) => void;
}

export const CryptoList: React.FC<CryptoListProps> = ({ cryptos, onToggleFavorite }) => {
  return (
    <div className="crypto-list">
      {cryptos.map((crypto) => (
        <CryptoListItem
          key={crypto.id}
          crypto={crypto}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};
```

---

## 🌐 API Layer (RTK Query)

### Benefits:

- **Automatic caching**: Reduces unnecessary API calls
- **Request deduplication**: Multiple identical requests share one API call
- **Optimistic updates**: Instant UI updates with rollback on error
- **Built-in loading/error states**: No manual state management needed

### Example: Crypto API

```typescript
// features/crypto/api/cryptoApi.ts
export const cryptoApi = createApi({
  reducerPath: "cryptoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.coingecko.com/api/v3",
  }),
  endpoints: (builder) => ({
    // Get crypto list with pagination
    getCryptoList: builder.query<CryptoMarket[], CryptoListParams>({
      query: (params) => {
        const queryString = new URLSearchParams({
          vs_currency: params.vs_currency || "usd",
          order: params.order || "market_cap_desc",
          per_page: String(params.per_page || 50),
          page: String(params.page || 1),
        }).toString();
        return `/coins/markets?${queryString}`;
      },
      keepUnusedDataFor: 5 * 60, // 5 minutes cache
    }),

    // Get crypto detail
    getCryptoDetail: builder.query<CryptoDetail, string>({
      query: (id) => `/coins/${id}?localization=false&market_data=true`,
    }),

    // Search cryptos
    searchCrypto: builder.query<SearchResult, string>({
      query: (query) => `/search?query=${query}`,
    }),
  }),
});

export const {
  useGetCryptoListQuery,
  useGetCryptoDetailQuery,
  useSearchCryptoQuery,
  useLazyGetCryptoListQuery, // For manual triggering
} = cryptoApi;
```

---

## 🔗 Shared Resources

### Custom Hooks

```typescript
// shared/hooks/index.ts

// Debounce hook
export const useDebounce = <T extends (...args: unknown[]) => unknown>(
  callback: T,
  delay: number
) => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  return useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => callback(...args), delay);
    },
    [callback, delay]
  );
};

// LocalStorage hook
export const useLocalStorage = <T>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T) => {
      try {
        setStoredValue(value);
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.error("Error saving to localStorage:", error);
      }
    },
    [key]
  );

  return [storedValue, setValue] as const;
};

// Lazy image loading
export const useLazyImage = (src: string | null, placeholder?: string) => {
  const [imageSrc, setImageSrc] = useState<string | undefined>(placeholder);

  useEffect(() => {
    if (!src) return;
    const img = new Image();
    img.src = src;
    img.onload = () => setImageSrc(src);
  }, [src]);

  return imageSrc;
};
```

### Utility Functions

```typescript
// shared/utils/index.ts

export const formatters = {
  currency: (value: number, symbol = "$") =>
    `${symbol}${value.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`,

  percent: (value: number) => `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`,

  compactNumber: (value: number) => {
    if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`;
    if (value >= 1e3) return `${(value / 1e3).toFixed(2)}K`;
    return value.toFixed(2);
  },
};

export const storage = {
  get: <T>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },
  set: <T>(key: string, value: T) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  },
  remove: (key: string) => localStorage.removeItem(key),
};
```

---

## 📋 Integration Steps

### Step 1: Install Dependencies

```bash
npm install @reduxjs/toolkit react-redux @reduxjs/toolkit/query react-router-dom axios
npm install -D @types/react @types/react-dom typescript
```

### Step 2: Set Up Redux Store

- Copy `src/app/store/index.ts` into your project
- Ensure all feature slices and APIs are imported

### Step 3: Wrap App with Providers

```typescript
// src/main.tsx
import { AppProviders } from './app/providers/AppProviders';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>
);
```

### Step 4: Set Up Routes

```typescript
// src/App.tsx
import { AppRoutes } from './app/routes/AppRoutes';

function App() {
  return <AppRoutes />;
}

export default App;
```

### Step 5: Create Features

- Create feature folders under `src/features/`
- Follow the feature structure pattern
- Export types, slices, hooks, and selectors

### Step 6: Use in Components

```typescript
// In a React component
import { useGetCryptoListQuery } from '../features/crypto/api/cryptoApi';
import { useDashboard } from '../features/dashboard/hooks';

export const MyComponent = () => {
  const { data, isLoading, error } = useGetCryptoListQuery({ page: 1, per_page: 50 });
  const { favorites, toggleFavorite } = useDashboard();

  return (
    <div>
      {/* Render data */}
    </div>
  );
};
```

---

## ✅ Best Practices

### 1. **Keep Components Small & Focused**

- Page components handle data fetching and composition
- UI components are stateless and reusable
- Feature components live in the feature folder

### 2. **Use TypeScript Strictly**

- Fully type all functions and components
- Use `as const` for constants
- Avoid `any` type

### 3. **Memoize Expensive Operations**

```typescript
const value = useMemo(() => computeExpensiveValue(), [dependency]);
const callback = useCallback(() => handleAction(), [dependency]);
```

### 4. **Use Selectors for Redux**

- Create reusable selectors for state slices
- Use `useSelector(selectUser)` instead of accessing nested state

### 5. **Lazy Load Routes**

```typescript
const DashboardPage = React.lazy(() =>
  import("../features/dashboard/DashboardPage").then((m) => ({
    default: m.DashboardPage,
  }))
);
```

### 6. **Handle Errors Gracefully**

- Provide fallback UI for loading/error states
- Log errors for debugging
- Show user-friendly error messages

### 7. **Leverage RTK Query**

- Use mutations for POST/PUT/DELETE
- Use queries for GET requests
- Enable cache for frequently accessed data

---

## 💡 Code Examples

### Using RTK Query in a Component

```typescript
import { useGetCryptoListQuery } from '../features/crypto/api/cryptoApi';

export const CryptoListPage = () => {
  const [page, setPage] = useState(1);

  const { data: cryptos, isLoading, error, isFetching } = useGetCryptoListQuery({
    page,
    per_page: 20,
  });

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div>
      <CryptoTable cryptos={cryptos} />
      <Pagination
        onPageChange={setPage}
        isLoading={isFetching}
      />
    </div>
  );
};
```

### Using Redux in a Component

```typescript
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../features/dashboard/dashboardSlice';
import { selectFavorites } from '../features/dashboard/selectors';

export const CryptoCard = ({ crypto }: { crypto: CryptoMarket }) => {
  const dispatch = useDispatch();
  const favorites = useSelector(selectFavorites);
  const isFavorite = favorites.includes(crypto.id);

  const handleToggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(crypto.id));
    } else {
      dispatch(addFavorite(crypto.id));
    }
  };

  return (
    <div className="crypto-card">
      <h3>{crypto.name}</h3>
      <button onClick={handleToggleFavorite}>
        {isFavorite ? '★ Favorited' : '☆ Add to Favorites'}
      </button>
    </div>
  );
};
```

### Using Custom Hooks

```typescript
import { useDebounce, useLocalStorage } from '../shared/hooks';

export const SearchCryptos = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [recentSearches, setRecentSearches] = useLocalStorage<string[]>(
    'recentSearches',
    []
  );

  const debouncedSearch = useDebounce((term: string) => {
    // Perform search
    setRecentSearches([term, ...recentSearches.slice(0, 4)]);
  }, 500);

  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          debouncedSearch(e.target.value);
        }}
        placeholder="Search cryptos..."
      />
      <RecentSearches searches={recentSearches} />
    </div>
  );
};
```

---

## 🚀 Performance Optimizations

1. **Code Splitting**: Routes are lazy-loaded automatically
2. **Caching**: RTK Query caches API responses automatically
3. **Memoization**: Components wrapped with React.memo when needed
4. **Debouncing**: Search and input handlers use debounce
5. **Image Optimization**: useLazyImage for efficient image loading
6. **Bundle Size**: Tree-shaking enabled for unused code removal

---

## 📚 References

- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [RTK Query Documentation](https://redux-toolkit.js.org/rtk-query/overview)
- [React Router Documentation](https://reactrouter.com/)
- [React Performance Optimization](https://react.dev/reference/react/useMemo)

---

## ✨ Summary

This architecture provides:

- ✅ Scalable feature-based structure
- ✅ Type-safe Redux state management
- ✅ Efficient API data fetching with RTK Query
- ✅ Reusable hooks and utilities
- ✅ Performance optimizations built-in
- ✅ Production-ready and maintainable code
- ✅ Clear separation of concerns
- ✅ Easy to extend and modify
