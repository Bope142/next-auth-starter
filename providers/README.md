# Providers

## Overview

This directory contains React Context Providers and third-party library providers that wrap the application or specific parts of it.

## Purpose

- Configure third-party libraries at the app level
- Provide global configurations
- Wrap the app with necessary providers
- Manage provider composition and order

## Current Providers

### `SessionProvider.tsx`

NextAuth.js session provider for authentication state management.

### `QueryProvider.tsx`

React Query/TanStack Query provider for data fetching and caching.

### `HeroUIProvider.tsx`

HeroUI/NextUI component library provider for theming and configuration.

### `theme-provider.tsx`

Theme management provider for dark/light mode and custom themes.

### `ProgressBarProvider.tsx`

Navigation progress bar provider for route transitions.

## Provider Order

The order of providers matters! Typical structure:

```tsx
<SessionProvider>
  <QueryProvider>
    <ThemeProvider>
      <HeroUIProvider>
        <ProgressBarProvider>{children}</ProgressBarProvider>
      </HeroUIProvider>
    </ThemeProvider>
  </QueryProvider>
</SessionProvider>
```

## Best Practices

1. **Composition**: Keep providers small and focused
2. **Performance**: Only wrap necessary parts of the app
3. **Type Safety**: Properly type provider props
4. **Default Values**: Provide sensible defaults
5. **Documentation**: Comment on why each provider is needed

## Usage in Root Layout

```typescript
// app/layout.tsx
import { SessionProvider } from "@/providers/SessionProvider";
import { QueryProvider } from "@/providers/QueryProvider";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <SessionProvider>
          <QueryProvider>{children}</QueryProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
```

## Provider Template

```typescript
"use client";

import { createContext, useContext, ReactNode } from "react";

interface MyProviderProps {
  children: ReactNode;
}

interface MyContextValue {
  // Your context values
}

const MyContext = createContext<MyContextValue | undefined>(undefined);

export function MyProvider({ children }: MyProviderProps) {
  const value: MyContextValue = {
    // Your implementation
  };

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
}

export function useMyContext() {
  const context = useContext(MyContext);
  if (!context) {
    throw new Error("useMyContext must be used within MyProvider");
  }
  return context;
}
```

## Common Providers to Add

- **Auth Provider**: User authentication state
- **Theme Provider**: Dark/light mode
- **Localization Provider**: i18n support
- **Toast Provider**: Notification system
- **Modal Provider**: Global modal management
- **Analytics Provider**: Tracking and analytics

## Difference: Providers vs Contexts

- **Providers**: Configure third-party libraries, wrap entire app
- **Contexts**: Custom app state (see `contexts/` directory)
