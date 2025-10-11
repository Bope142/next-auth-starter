# Constants

## Overview

This directory contains application-wide constants, configuration values, and static data that don't change during runtime.

## Purpose

- Define unchanging values used throughout the app
- Centralize configuration constants
- Provide single source of truth for static values
- Improve maintainability and reduce magic numbers/strings
- Enable easy configuration updates

## Current Files

### `appConstants.ts`

Application-level constants like app name, version, API endpoints, etc.

## Structure

```
constants/
├── appConstants.ts      # General app constants
├── routes.ts            # Route paths
├── api.ts              # API endpoints
├── config.ts           # Configuration values
└── [feature]/          # Feature-specific constants
```

## Best Practices

1. **UPPER_SNAKE_CASE**: Use for constant names
   ```typescript
   export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
   ```
2. **Grouping**: Group related constants in objects
   ```typescript
   export const PAGINATION = {
     DEFAULT_PAGE_SIZE: 10,
     MAX_PAGE_SIZE: 100,
   } as const;
   ```
3. **Type Safety**: Use `as const` for literal types
4. **Documentation**: Comment on non-obvious values
5. **Environment Specific**: Use env vars for env-specific values

## Common Constant Types

### Application Constants

```typescript
// constants/appConstants.ts
export const APP_NAME = "My Application";
export const APP_VERSION = "1.0.0";
export const APP_DESCRIPTION = "A Next.js starter template";

export const CONTACT_EMAIL = "contact@example.com";
export const SUPPORT_EMAIL = "support@example.com";
```

### Route Constants

```typescript
// constants/routes.ts
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
  SETTINGS: "/settings",

  // Dynamic routes with function helpers
  USER_PROFILE: (id: string) => `/users/${id}`,
  PRODUCT_DETAIL: (slug: string) => `/products/${slug}`,
} as const;
```

### API Endpoint Constants

```typescript
// constants/api.ts
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
    REGISTER: "/auth/register",
  },
  USERS: {
    LIST: "/users",
    DETAIL: (id: string) => `/users/${id}`,
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
  },
  PRODUCTS: {
    LIST: "/products",
    DETAIL: (id: string) => `/products/${id}`,
  },
} as const;
```

### Configuration Constants

```typescript
// constants/config.ts
export const CONFIG = {
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 10,
    MAX_PAGE_SIZE: 100,
  },
  FILE_UPLOAD: {
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_TYPES: ["image/jpeg", "image/png", "image/webp"],
  },
  TIMEOUTS: {
    API_REQUEST: 30000, // 30 seconds
    DEBOUNCE: 300, // 300ms
    TOAST_DURATION: 5000, // 5 seconds
  },
} as const;
```

### UI Constants

```typescript
// constants/ui.ts
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  "2XL": 1536,
} as const;

export const Z_INDEX = {
  MODAL: 1000,
  DROPDOWN: 900,
  HEADER: 800,
  OVERLAY: 700,
} as const;

export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;
```

### Status Constants

```typescript
// constants/status.ts
export const ORDER_STATUS = {
  PENDING: "pending",
  PROCESSING: "processing",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
} as const;

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];
```

### Error Messages

```typescript
// constants/messages.ts
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Network error. Please check your connection.",
  UNAUTHORIZED: "You are not authorized to perform this action.",
  NOT_FOUND: "The requested resource was not found.",
  VALIDATION_ERROR: "Please check your input and try again.",
  SERVER_ERROR: "An unexpected error occurred. Please try again later.",
} as const;

export const SUCCESS_MESSAGES = {
  SAVED: "Changes saved successfully!",
  DELETED: "Item deleted successfully!",
  CREATED: "Item created successfully!",
  UPDATED: "Item updated successfully!",
} as const;
```

### Regex Patterns

```typescript
// constants/patterns.ts
export const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^\+?[\d\s\-()]+$/,
  URL: /^https?:\/\/.+/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/,
} as const;
```

## Usage Example

```typescript
import { ROUTES } from "@/constants/routes";
import { API_ENDPOINTS } from "@/constants/api";
import { CONFIG } from "@/constants/config";

// Navigate to route
router.push(ROUTES.DASHBOARD);

// Build dynamic route
const userProfileUrl = ROUTES.USER_PROFILE("123");

// API call
fetch(API_ENDPOINTS.USERS.LIST);

// Use configuration
if (file.size > CONFIG.FILE_UPLOAD.MAX_SIZE) {
  throw new Error("File too large");
}
```

## Constants vs Environment Variables

### Use Constants for:

- Application-wide static values
- Configuration that doesn't change between environments
- UI constants (breakpoints, z-indices)
- Routes and endpoints structure

### Use Environment Variables for:

- API URLs (different per environment)
- API keys and secrets
- Feature flags
- Environment-specific configuration

## Type Safety with `as const`

```typescript
// Without 'as const'
const COLORS = {
  PRIMARY: "blue",
}; // type: { PRIMARY: string }

// With 'as const'
const COLORS = {
  PRIMARY: "blue",
} as const; // type: { readonly PRIMARY: "blue" }
```

## Exporting Constants

```typescript
// Named exports (recommended)
export const MAX_SIZE = 100;
export const MIN_SIZE = 10;

// Default export for grouped constants
export default {
  MAX_SIZE: 100,
  MIN_SIZE: 10,
} as const;
```

## When to Create Constants

- Values used in multiple files
- Magic numbers or strings that need explanation
- Configuration values that might change
- Enum-like values
- API endpoints and routes
- Error/success messages
- Regex patterns

## When NOT to Use Constants

- Values that change during runtime (use state)
- Environment-specific values (use env vars)
- Values used only once in one file
- Computed or derived values (use functions)
