# Crypto Dashboard - Complete Setup Guide

## ✅ Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git for version control

## 📦 Installation & Setup

### 1. Install Dependencies

All required dependencies are already in `package.json`. Install them:

```bash
npm install
```

**Key dependencies included:**

- `@reduxjs/toolkit` - State management
- `react-redux` - React bindings for Redux
- `react-router-dom` - Routing
- `axios` - HTTP client
- `vite` - Build tool
- `typescript` - Type safety
- `vitest` - Testing framework
- `msw` - Mock Service Worker for API mocking

### 2. Project Structure

The project follows a feature-based architecture:

```
src/
├── app/                    # App-level setup
│   ├── store/             # Redux store
│   ├── providers/         # App providers (Redux)
│   └── routes/            # Router configuration
├── features/              # Feature modules
│   ├── auth/             # Authentication feature
│   ├── crypto/           # Cryptocurrency feature
│   └── dashboard/        # Dashboard feature
├── layout/               # App shell (Navbar, Footer)
├── shared/               # Reusable code
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions
│   ├── constants/       # App constants
│   └── types/           # Shared types
├── styles/              # Global styles
├── assets/              # Static files
└── __mocks__/           # Mock data
```

### 3. Environment Setup

Create a `.env` file in the root:

```env
# API Configuration
VITE_API_BASE_URL=https://api.coingecko.com/api/v3
VITE_AUTH_API_BASE_URL=http://localhost:3001/api

# Feature Flags
VITE_ENABLE_MOCK_API=false
VITE_DEBUG_MODE=false
```

### 4. Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 🔧 Configuration

### Redux Store

Located in `src/app/store/index.ts`, the store is pre-configured with:

- **Redux Toolkit** slices for auth and dashboard
- **RTK Query** for API management
- **DevTools** integration for debugging
- **Middleware** setup for smooth operation

No additional configuration needed!

### API Endpoints

Update in `src/shared/constants/index.ts`:

```typescript
export const API_ENDPOINTS = {
  BASE_URL: "https://api.coingecko.com/api/v3",
  CRYPTO_LIST: "/coins/markets",
  CRYPTO_DETAIL: "/coins",
};
```

### Cache Configuration

Modify cache times in `src/shared/constants/index.ts`:

```typescript
export const CACHE_TIMES = {
  CRYPTO_LIST: 5 * 60 * 1000, // 5 minutes
  CRYPTO_DETAIL: 10 * 60 * 1000, // 10 minutes
};
```

## 📝 Development Workflow

### Adding a New Feature

1. Create feature folder: `src/features/[feature-name]`

2. Create standard files:

```
[feature-name]/
├── api/
│   └── [feature-name]Api.ts       # RTK Query endpoints
├── components/                     # React components
├── types/
│   └── index.ts                   # Type definitions
├── [feature-name]Slice.ts          # Redux slice (optional)
├── selectors.ts                    # Redux selectors
├── hooks.ts                        # Custom hooks
└── [Feature-name]Page.tsx          # Page component
```

3. Register in Redux store:

```typescript
// src/app/store/index.ts
import { [feature-name]Api } from '../features/[feature-name]/api/[feature-name]Api';

export const store = configureStore({
  reducer: {
    [featureApi.reducerPath]: featureApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(featureApi.middleware),
});
```

### Creating a New Page

```typescript
// src/features/[feature]/[Feature]Page.tsx
import React, { Suspense, useMemo } from 'react';
import { use[Feature]Query } from './api/[feature]Api';
import { [Feature]Component } from './components/[Feature]Component';

export const [Feature]Page: React.FC = () => {
  const queryParams = useMemo(() => ({}), []);
  const { data, isLoading, error } = use[Feature]Query(queryParams);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading data</div>;

  return (
    <div className="[feature]-page">
      <h1>[Feature] Page</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <[Feature]Component data={data} />
      </Suspense>
    </div>
  );
};
```

### Adding a New API Endpoint

```typescript
// src/features/[feature]/api/[feature]Api.ts
export const [feature]Api = createApi({
  reducerPath: '[feature]Api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_ENDPOINTS.BASE_URL,
  }),
  endpoints: (builder) => ({
    get[Feature]: builder.query<[Type][], [Params]>({
      query: (params) => ({
        url: '/endpoint',
        params,
      }),
      keepUnusedDataFor: CACHE_TIMES.[FEATURE],
    }),
  }),
});

export const { useGet[Feature]Query } = [feature]Api;
```

### Adding Redux Slice

```typescript
// src/features/[feature]/[feature]Slice.ts
const [feature]Slice = createSlice({
  name: '[feature]',
  initialState,
  reducers: {
    updateState: (state, action) => {
      // Update state
    },
  },
});

export const { updateState } = [feature]Slice.actions;
export default [feature]Slice.reducer;
```

## 🎨 Styling

### Global Styles

Located in `src/styles/`:

- `index.css` - Global reset styles
- `globals.css` - Typography and utilities
- `layout.css` - Layout components
- `variables.css` - CSS variables (theme)

### Component Styles

Each component can have its own CSS file:

```typescript
// Feature component
import './FeatureName.css';

export const FeatureName = () => (
  <div className="feature-name">...</div>
);
```

### Tailwind (Optional)

To use Tailwind CSS, install and configure:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## 🧪 Testing

### Run Tests

```bash
npm run test
```

### Write Tests

Tests go in `__tests__/` directories:

```typescript
// features/crypto/__tests__/CryptoList.test.tsx
import { render, screen } from '@testing-library/react';
import { CryptoList } from '../components/CryptoList';

describe('CryptoList', () => {
  it('renders crypto list', () => {
    const cryptos = [/* mock data */];
    render(<CryptoList cryptos={cryptos} />);
    expect(screen.getByText(/bitcoin/i)).toBeInTheDocument();
  });
});
```

## 🚀 Build & Deploy

### Build for Production

```bash
npm run build
```

Generates optimized build in `dist/` folder.

### Preview Build

```bash
npm run preview
```

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

## 📊 Debugging

### Redux DevTools

1. Install [Redux DevTools Extension](https://github.com/reduxjs/redux-devtools-extension)
2. Open browser DevTools → Redux tab
3. Track state changes and time-travel debug

### React DevTools

Install [React Developer Tools](https://react-devtools-tutorial.vercel.app/) for:

- Component tree inspection
- Props and state tracking
- Performance profiling

### Network Tab

Monitor API calls in browser DevTools → Network tab

## ⚙️ Advanced Configuration

### TypeScript Strict Mode

Enable in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true
  }
}
```

### ESLint Rules

Configure in `eslint.config.js` for code quality

### Prettier Formatting

Runs automatically on save (via Vite)

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- --port 3001
```

### Redux State Not Updating

1. Check Redux DevTools for dispatched actions
2. Verify reducer logic
3. Ensure state is immutable

### API 404 Errors

1. Check `API_ENDPOINTS` in constants
2. Verify RTK Query endpoint URL
3. Check browser network tab for actual URL

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📚 Resources

- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [RTK Query Guide](https://redux-toolkit.js.org/rtk-query/overview)
- [React Router V7](https://reactrouter.com/en/main)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🎯 Next Steps

1. ✅ Project is set up and ready
2. 📦 All dependencies installed
3. 🔧 Redux store configured
4. 🌐 API layer (RTK Query) ready
5. 🎨 Styling system in place
6. 📝 Documentation complete

**Start building features!** Follow the "Adding a New Feature" section above.

## 💡 Pro Tips

1. **Use Redux DevTools**: Invaluable for debugging state
2. **Leverage RTK Query**: Automatic caching saves API calls
3. **Component Memoization**: Use React.memo for expensive renders
4. **Custom Hooks**: Extract logic into reusable hooks
5. **Type Everything**: Strong typing prevents runtime errors
6. **Lazy Load Routes**: Better performance with code splitting
7. **Cache Wisely**: Balance freshness vs. performance

---

**Happy coding! 🚀**
