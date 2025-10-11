# Mocks

## Overview

This directory contains mock data and fixtures used for development, testing, and prototyping.

## Purpose

- Provide realistic data for development
- Enable frontend development without backend
- Support unit and integration testing
- Facilitate component development in isolation
- Speed up prototyping and demos

## Structure

```
mocks/
├── session-user/        # User session mock data
├── api/                 # Mock API responses
├── handlers/            # MSW (Mock Service Worker) handlers
└── index.ts             # Centralized exports
```

## Best Practices

1. **Realistic Data**: Mock data should resemble production data
2. **Type Safety**: Use validators/types to ensure mock data is valid
3. **Organization**: Group mocks by feature or entity
4. **Naming**: Use `mock.[entity].ts` pattern
5. **Variety**: Provide multiple scenarios (success, error, edge cases)
6. **Documentation**: Comment on the purpose of each mock

## Mock Data Example

```typescript
import type { UserSession } from "@/validators/users/validator.user-session";

export const mockAdminSession: UserSession = {
  user: {
    username: "admin_user",
    email: "admin@example.com",
    role: "ADMIN",
  },
  authTokens: {
    accessToken: "mock_access_token_xyz",
    refreshToken: "mock_refresh_token_abc",
    expiresAt: "2024-12-31 23:59:59",
    refreshExpiresAt: "2025-01-07 23:59:59",
  },
};
```

## Use Cases

### 1. Development

Use mocks when backend is not ready or unavailable:

```typescript
import { mockAdminSession } from "@/mocks";

// Use in your component during development
const session = mockAdminSession;
```

### 2. Testing

Use mocks in unit tests:

```typescript
import { mockAdminSession } from "@/mocks";

test("should display user info", () => {
  render(<UserProfile session={mockAdminSession} />);
  expect(screen.getByText("admin@example.com")).toBeInTheDocument();
});
```

### 3. Storybook

Use mocks for component stories:

```typescript
import { mockAdminSession } from "@/mocks";

export const Default = {
  args: {
    session: mockAdminSession,
  },
};
```

## Mock Service Worker (MSW)

For API mocking, consider using MSW:

```typescript
// mocks/handlers/auth.handlers.ts
import { http, HttpResponse } from "msw";
import { mockAdminSession } from "@/mocks";

export const authHandlers = [
  http.post("/api/auth/login", () => {
    return HttpResponse.json(mockAdminSession);
  }),
];
```

## Mock Categories

### User Mocks

User profiles, sessions, authentication data.

### API Response Mocks

Complete API responses with proper structure.

### Entity Mocks

Products, orders, transactions, etc.

### Edge Case Mocks

Empty states, error states, loading states.

## Environment-Based Mocking

```typescript
// Use mocks only in development
if (process.env.NODE_ENV === "development") {
  const { mockAdminSession } = await import("@/mocks");
  // Use mock data
}
```

## Validation

Always validate mock data against schemas:

```typescript
import { schemaUserSession } from "@/validators/users/validator.user-session";

// Ensure mock data is valid
const validatedMock = schemaUserSession.parse(mockAdminSession);
```

## When to Create Mocks

- Starting a new feature without backend
- Writing tests
- Creating component documentation (Storybook)
- Demonstrating features to stakeholders
- Developing offline-first features
