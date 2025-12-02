# 📋 Quick Reference Guide

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Format code
npm run format

# Run tests
npm run test

# Type check
npm run type-check
```

## 📂 File Structure Quick Links

### Core App Files

- `src/main.tsx` - Entry point
- `src/App.tsx` - Main app component
- `src/app/store/index.ts` - Redux store

### Features

- `src/features/auth/` - Authentication
- `src/features/crypto/` - Cryptocurrency data
- `src/features/dashboard/` - Dashboard state

### Layout

- `src/layout/GlobalLayout.tsx` - Main layout
- `src/layout/Navbar/` - Navigation
- `src/layout/Footer/` - Footer

### Shared

- `src/shared/hooks/` - Custom hooks
- `src/shared/utils/` - Utility functions
- `src/shared/constants/` - Constants & endpoints
- `src/shared/types/` - TypeScript types

### Styles

- `src/styles/` - Global CSS files

## 🏗️ Adding a New Feature

### 1. Create Folder Structure

```bash
mkdir -p src/features/[feature-name]/api
mkdir -p src/features/[feature-name]/components
mkdir -p src/features/[feature-name]/types
```

### 2. Create Files

**types/index.ts** - Define feature types

```typescript
export interface [Type] {
  id: string;
  // ...
}
```

**api/[feature]Api.ts** - RTK Query endpoints

```typescript
export const [feature]Api = createApi({
  reducerPath: '[feature]Api',
  baseQuery: fetchBaseQuery({ baseUrl: API_ENDPOINTS.BASE_URL }),
  endpoints: (builder) => ({
    get[Feature]: builder.query<[Type][], void>({
      query: () => '/endpoint',
    }),
  }),
});
```

**[feature]Slice.ts** - Redux slice (if needed)

```typescript
const [feature]Slice = createSlice({
  name: '[feature]',
  initialState: { /* ... */ },
  reducers: { /* ... */ },
});
```

**selectors.ts** - Redux selectors

```typescript
export const select[Feature] = (state: RootState) => state.[feature];
```

**hooks.ts** - Custom hooks

```typescript
export const use[Feature] = () => {
  // Hook implementation
};
```

**[Feature]Page.tsx** - Page component

```typescript
export const [Feature]Page: React.FC = () => {
  // Component implementation
};
```

### 3. Register in Store

Add to `src/app/store/index.ts`:

```typescript
import { [feature]Api } from '../features/[feature]/api/[feature]Api';

export const store = configureStore({
  reducer: {
    [featureApi.reducerPath]: featureApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(featureApi.middleware),
});
```

### 4. Add Route (if page)

Update `src/app/routes/AppRoutes.tsx`:

```typescript
const [Feature]Page = React.lazy(() =>
  import('../../features/[feature]/[Feature]Page')
);

// Add to Routes
<Route path="/[feature]" element={<[Feature]Page />} />
```

## 🔧 Common Patterns

### Using RTK Query Query

```typescript
import { useGet[Feature]Query } from '../api/[feature]Api';

const { data, isLoading, error } = useGet[Feature]Query();
```

### Using RTK Query Mutation

```typescript
import { useCreate[Feature]Mutation } from '../api/[feature]Api';

const [create[Feature], { isLoading }] = useCreate[Feature]Mutation();

const handleCreate = async (data) => {
  await create[Feature](data);
};
```

### Using Redux

```typescript
import { useDispatch, useSelector } from 'react-redux';
import { action } from '../[feature]Slice';
import { select[Feature] } from '../selectors';

const value = useSelector(select[Feature]);
const dispatch = useDispatch();

dispatch(action(payload));
```

### Using Custom Hooks

```typescript
import { useDebounce, useLocalStorage } from "../shared/hooks";

const debouncedSearch = useDebounce(handleSearch, 500);
const [savedValue, setSavedValue] = useLocalStorage("key", defaultValue);
```

## 🎨 Component Patterns

### Page Component (with RTK Query)

```typescript
import React, { Suspense, useMemo } from 'react';
import { useGet[Feature]Query } from '../api/[feature]Api';

export const [Feature]Page: React.FC = () => {
  const { data, isLoading, error } = useGet[Feature]Query();

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <[Feature]Component data={data} />
    </Suspense>
  );
};
```

### UI Component (Stateless)

```typescript
interface [Feature]Props {
  data: [Type][];
  onAction?: (id: string) => void;
}

export const [Feature]: React.FC<[Feature]Props> = ({
  data,
  onAction,
}) => {
  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>{/* render item */}</div>
      ))}
    </div>
  );
};
```

## 📊 Redux Patterns

### Slice with Actions

```typescript
const slice = createSlice({
  name: "feature",
  initialState: {
    /* ... */
  },
  reducers: {
    action: (state, action: PayloadAction<Type>) => {
      // Mutate state (Redux Toolkit uses Immer)
      state.property = action.payload;
    },
  },
});

export const { action } = slice.actions;
export default slice.reducer;
```

### Selectors

```typescript
export const selectAll = (state: RootState) => state.feature;
export const selectById = (id: string) => (state: RootState) =>
  state.feature.items.find((item) => item.id === id);
```

## 🌐 API Patterns

### Query (GET)

```typescript
endpoints: (builder) => ({
  getItem: builder.query<Item, string>({
    query: (id) => `/items/${id}`,
    keepUnusedDataFor: 5 * 60, // 5 minutes
  }),
}),
```

### Mutation (POST/PUT/DELETE)

```typescript
endpoints: (builder) => ({
  createItem: builder.mutation<Item, CreateItemPayload>({
    query: (payload) => ({
      url: '/items',
      method: 'POST',
      body: payload,
    }),
    invalidatesTags: ['Items'], // Refetch list after create
  }),
}),
```

## 💾 LocalStorage Patterns

### Using Hook

```typescript
const [value, setValue] = useLocalStorage("key", defaultValue);

// Automatically persists to localStorage
setValue(newValue);
```

### Using Utility

```typescript
import { storage } from "../shared/utils";

storage.set("key", value);
const value = storage.get("key");
storage.remove("key");
```

## 🎯 Formatting Utilities

```typescript
import { formatters } from "../shared/utils";

// Currency
formatters.currency(1234.56); // '$1,234.56'

// Percent
formatters.percent(12.5); // '+12.50%'

// Compact number
formatters.compactNumber(1500000); // '1.50M'
```

## 🔍 Redux DevTools

- Open DevTools → Redux tab
- See all dispatched actions
- Time-travel debug
- Track state changes

## 🚀 Deploy Commands

### Vercel

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### GitHub Pages

```bash
npm run build
# Deploy dist/ folder
```

## 🧪 Testing Commands

```bash
# Run tests
npm run test

# Watch mode
npm run test -- --watch

# Coverage
npm run test -- --coverage

# Specific file
npm run test -- auth.test.tsx
```

## 📝 Common Edits

### Add New Endpoint

Edit: `src/features/[feature]/api/[feature]Api.ts`

### Add New Action

Edit: `src/features/[feature]/[feature]Slice.ts`

### Add New Constant

Edit: `src/shared/constants/index.ts`

### Add New Utility

Edit: `src/shared/utils/index.ts`

### Add New Custom Hook

Edit: `src/shared/hooks/index.ts` or create new file

### Add New Global Style

Edit: `src/styles/` CSS files

### Add New Route

Edit: `src/app/routes/AppRoutes.tsx`

## 🔗 Import Paths

```typescript
// Components
import { GlobalLayout } from "../../layout/GlobalLayout";

// Features
import { useGetCryptoListQuery } from "../../features/crypto/api/cryptoApi";

// Shared
import { useDebounce } from "../../shared/hooks";
import { formatters } from "../../shared/utils";
import { API_ENDPOINTS } from "../../shared/constants";

// Types
import type { User } from "../../features/auth/types";
```

## 📖 Documentation Links

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Full architecture guide
- [SETUP.md](./SETUP.md) - Setup & configuration
- [README.md](./README.md) - Project overview
- [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md) - What was implemented

## 🆘 Troubleshooting

| Problem                  | Solution                                            |
| ------------------------ | --------------------------------------------------- |
| Redux state not updating | Check Redux DevTools for dispatched actions         |
| API returning 404        | Verify URL in `shared/constants/index.ts`           |
| Type errors              | Run `npm run type-check`                            |
| Build fails              | Clear `node_modules` and reinstall                  |
| Port 3000 busy           | Use `npm run dev -- --port 3001`                    |
| Changes not reflecting   | Restart dev server with `Ctrl+C` then `npm run dev` |

---

**Keep this file open for quick reference while developing!** 📖
