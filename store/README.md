# Store

## Overview

This directory is reserved for global state management using **Zustand**, **Redux Toolkit**, or your preferred state management solution.

## Purpose

- Manage global application state
- Share state across multiple components
- Handle complex state logic
- Provide predictable state updates

## Recommended Structure

```
store/
├── slices/           # State slices (for Redux/Zustand)
│   ├── authSlice.ts
│   ├── userSlice.ts
│   └── uiSlice.ts
├── hooks/            # Custom hooks for store access
│   ├── useAuth.ts
│   └── useUser.ts
└── index.ts          # Store configuration and exports
```

## State Management Options

### Option 1: Zustand (Recommended for Next.js)

```typescript
import { create } from "zustand";

interface AuthState {
  user: User | null;
  setUser: (user: User) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
}));
```

### Option 2: Redux Toolkit

```typescript
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
```

## Best Practices

1. **Keep State Minimal**: Only store what's truly global
2. **Normalize Data**: Avoid nested structures when possible
3. **Derive State**: Use selectors/computed values instead of storing derived data
4. **Persistence**: Use middleware for localStorage/sessionStorage sync if needed
5. **TypeScript**: Always type your state and actions

## When to Use Global State

✅ **DO USE** for:

- User authentication data
- Theme preferences
- Global UI state (modals, drawers)
- Shopping cart data
- Real-time notifications

❌ **DON'T USE** for:

- Component-local state
- Form state (use React Hook Form or similar)
- Cached API data (use React Query/SWR)
- URL/route parameters

## Alternative: React Context

For simple global state, consider using React Context (see `contexts/` directory).

## Migration Note

If you're starting fresh, consider:

- **Zustand**: Simple, minimal boilerplate
- **Redux Toolkit**: Complex apps with middleware needs
- **Jotai/Recoil**: Atomic state management
- **Context + useReducer**: Built-in React solution
